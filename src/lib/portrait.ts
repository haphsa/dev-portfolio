// Photographic treatment only: pixels of the real photograph are toned and cut out, never redrawn.
import { assets } from '../app-data';

const OW = 760;
const OH = 940;

type Mask = { person: Float32Array; face: Float32Array; w: number; h: number };
type Crop = { x: number; y: number; w: number; h: number };

async function segment(img: HTMLImageElement): Promise<Mask> {
  const vision = await import('@mediapipe/tasks-vision');
  let lastError: unknown;
  for (const version of ['latest', '0.10.14']) {
    try {
      const files = await vision.FilesetResolver.forVisionTasks(`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${version}/wasm`);
      const seg = await vision.ImageSegmenter.createFromOptions(files, {
        baseOptions: { modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_multiclass_256x256/float32/latest/selfie_multiclass_256x256.tflite' },
        runningMode: 'IMAGE',
        outputConfidenceMasks: true,
        outputCategoryMask: false,
      });
      const result = seg.segment(img);
      const masks = result.confidenceMasks;
      if (!masks || masks.length < 4) {
        result.close?.();
        seg.close();
        throw new Error('The portrait segmentation model returned incomplete masks.');
      }
      const bg = masks[0];
      const person = Float32Array.from(bg.getAsFloat32Array() as Float32Array, (v) => 1 - v);
      // class 3 of this model is face skin
      const face = Float32Array.from(masks[3].getAsFloat32Array() as Float32Array);
      const out = { person, face, w: bg.width, h: bg.height };
      result.close?.();
      seg.close();
      return out;
    } catch (e) {
      lastError = e;
    }
  }
  throw lastError;
}

function bounds(values: Float32Array, w: number, h: number, threshold: number) {
  let minX = w, maxX = 0, minY = h, maxY = 0, n = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (values[y * w + x] > threshold) {
      n++;
      minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    }
  }
  return n > 30 && maxY > minY ? { minX, maxX, minY, maxY } : null;
}

/** Frames the face first; falls back to the upper body when no face is found. */
function cropFor(img: HTMLImageElement, mask?: Mask): Crop {
  const W = img.naturalWidth;
  const H = img.naturalHeight;
  const maxH = Math.min(H, (W * OH) / OW);
  let cx = W * 0.62;
  let top = H * 0.3;
  let ch = H * 0.58;
  const face = mask && bounds(mask.face, mask.w, mask.h, 0.5);
  const body = mask && bounds(mask.person, mask.w, mask.h, 0.6);
  if (mask && face) {
    const fh = ((face.maxY - face.minY) / mask.h) * H;
    cx = ((face.minX + face.maxX) / 2 / mask.w) * W;
    ch = Math.min(fh * 2.5, maxH);
    top = ((face.minY + face.maxY) / 2 / mask.h) * H - ch * 0.4;
  } else if (mask && body) {
    cx = ((body.minX + body.maxX) / 2 / mask.w) * W;
    ch = ((body.maxY - body.minY) / mask.h) * H * 0.7;
    top = (body.minY / mask.h) * H - ch * 0.08;
  }
  ch = Math.min(ch, maxH);
  const cw = (ch * OW) / OH;
  return { x: Math.max(0, Math.min(W - cw, cx - cw / 2)), y: Math.max(0, Math.min(H - ch, top)), w: cw, h: ch };
}

function canvas(w = OW, h = OH) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d', { willReadFrequently: true })!] as const;
}

/** Resamples a model mask into the cropped output frame, with a smooth threshold and feather. */
function alphaFor(values: Float32Array, mask: Mask, img: HTMLImageElement, crop: Crop, blur: number) {
  const [mc, mg] = canvas(mask.w, mask.h);
  const md = mg.createImageData(mask.w, mask.h);
  for (let i = 0; i < values.length; i++) {
    const t = Math.max(0, Math.min(1, (values[i] - 0.3) / 0.45));
    md.data[i * 4] = md.data[i * 4 + 1] = md.data[i * 4 + 2] = t * t * (3 - 2 * t) * 255;
    md.data[i * 4 + 3] = 255;
  }
  mg.putImageData(md, 0, 0);
  const [, ag] = canvas();
  ag.fillRect(0, 0, OW, OH);
  ag.filter = `blur(${blur}px)`;
  const sx = mask.w / img.naturalWidth;
  const sy = mask.h / img.naturalHeight;
  ag.drawImage(mc, crop.x * sx, crop.y * sy, crop.w * sx, crop.h * sy, 0, 0, OW, OH);
  return ag.getImageData(0, 0, OW, OH).data;
}

function render(img: HTMLImageElement, mask?: Mask) {
  const crop = cropFor(img, mask);
  const [, sg] = canvas();
  sg.drawImage(img, crop.x, crop.y, crop.w, crop.h, 0, 0, OW, OH);
  const src = sg.getImageData(0, 0, OW, OH).data;
  const [, bl] = canvas();
  bl.filter = 'blur(10px)';
  bl.drawImage(sg.canvas, 0, 0);
  const soft = bl.getImageData(0, 0, OW, OH).data;
  const alpha = mask ? alphaFor(mask.person, mask, img, crop, 1.5) : null;
  const faceA = mask ? alphaFor(mask.face, mask, img, crop, 16) : null;

  const [out, og] = canvas();
  const result = og.createImageData(OW, OH);
  const d = result.data;
  const lum = (p: Uint8ClampedArray, i: number) => (p[i] * 0.34 + p[i + 1] * 0.52 + p[i + 2] * 0.14) / 255;
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) - 0.5;

  for (let y = 0; y < OH; y++) {
    for (let x = 0; x < OW; x++) {
      const i = (y * OW + x) * 4;
      const f = faceA ? faceA[i] / 255 : 0;
      const l = lum(src, i);
      let v = Math.max(0, Math.min(1, l + (l - lum(soft, i)) * 0.4));
      v = v * 0.45 + v * v * (3 - 2 * v) * 0.55;
      // lift the face so it stays the brightest, clearest thing in the frame
      v += (Math.pow(v, 0.82) - v) * f;
      const key = Math.max(0, 1 - Math.hypot((x - OW * 0.6) / OW, (y - OH * 0.3) / OH) * 1.2);
      v = Math.min(1, v * Math.max(0.78 + key * 0.45, f * 1.1));
      let r = v * 255, g = v * 255, b = v * 258;
      const grain = rand() * (1 - f * 0.75);
      if (alpha) {
        const a = alpha[i] / 255;
        const wall = 112 - (y / OH) * 58 + (x / OW) * 24 + Math.sin(y * 0.021 + Math.sin(x * 0.013) * 3) * 4 + rand() * 26;
        const left = alpha[(y * OW + Math.max(0, x - 16)) * 4] / 255;
        const right = alpha[(y * OW + Math.min(OW - 1, x + 7)) * 4] / 255;
        const rim = a * Math.max(0, a - left) * (1 - f);
        const rim2 = a * Math.max(0, a - right) * 0.35 * (1 - f);
        r = wall * (1 - a) + r * a + (rim + rim2) * 90;
        g = wall * (1 - a) + g * a + (rim + rim2) * 48;
        b = (wall + 3) * (1 - a) + b * a + (rim + rim2) * 210;
      } else {
        const edge = Math.max(0.3, Math.min(1, 1.6 - Math.hypot((x - OW * 0.55) / (OW * 0.52), (y - OH * 0.45) / (OH * 0.62))));
        const violet = Math.max(0, x < OW * 0.25 ? 1 - x / (OW * 0.25) : 0);
        r = r * edge + violet * 22; g = g * edge + violet * 9; b = b * edge + violet * 55;
      }
      const fade = y > OH * 0.85 ? 1 - ((y - OH * 0.85) / (OH * 0.15)) * 0.4 : 1;
      d[i] = r * fade + grain * 20;
      d[i + 1] = g * fade + grain * 20;
      d[i + 2] = b * fade + grain * 20;
      d[i + 3] = 255;
    }
  }
  og.putImageData(result, 0, 0);
  return out.toDataURL('image/jpeg', 0.92);
}

let cached: Promise<HTMLImageElement> | null = null;
const listeners = new Set<(s: string) => void>();
let latest = '';
const emit = (s: string) => { latest = s; listeners.forEach((f) => f(s)); };

export function subscribePortrait(fn: (s: string) => void) {
  listeners.add(fn);
  if (latest) fn(latest);
  if (!cached && assets.portrait) {
    cached = (async () => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = assets.portrait;
      await img.decode();
      emit(render(img));
      try {
        const mask = await segment(img);
        emit(render(img, mask));
      } catch (e) {
        console.warn('Background separation unavailable; using toned portrait.', e);
      }
      return img;
    })();
    cached.catch(() => emit(assets.portrait));
  }
  return () => { listeners.delete(fn); };
}
