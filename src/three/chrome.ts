import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';

/** A dark studio with white softboxes and two violet strips: lighting only, never shown on screen. */
export function chromeEnvironment(renderer: any) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#08080b');
  const panel = (color: string, power: number, w: number, h: number, pos: [number, number, number]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(...pos);
    m.lookAt(0, 0, 0);
    scene.add(m);
  };
  panel('#ffffff', 3.2, 7, 2.2, [0, 6, 3]);
  panel('#ffffff', 2, 1.2, 9, [-6, 0, 2]);
  panel('#dfe2ee', 1.3, 3, 6, [5, 1, 5]);
  panel('#7c4dff', 2.6, 2.2, 7, [6, -2, -1]);
  panel('#8b5cf6', 1.5, 8, 1.4, [-1, -6, 1]);
  panel('#9a9aa4', 0.8, 10, 3, [0, 1, -7]);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const texture = pmrem.fromScene(scene, 0.015).texture;
  pmrem.dispose();
  return texture;
}

export const chromeMaterial = () =>
  new THREE.MeshPhysicalMaterial({ color: '#e4e5ec', metalness: 1, roughness: 0.13, clearcoat: 0.6, side: THREE.DoubleSide, envMapIntensity: 1.25 });

async function parse(url: string): Promise<{ model: any; info: string }> {
  // `url` is the wired chromeStar asset handed down by the Worker, never viewer input.
  const loader = new THREE.FileLoader();
  loader.setResponseType('arraybuffer');
  const buf = (await loader.loadAsync(url)) as ArrayBuffer;
  const head = new TextDecoder().decode(buf.slice(0, 512));
  const info = `${(buf.byteLength / 1024).toFixed(1)} KB, starts "${head.slice(0, 4).replace(/[^ -~]/g, '?')}"`;
  try {
    let model: any;
    if (head.startsWith('glTF') || head.trim().startsWith('{')) {
      model = await new Promise<any>((ok, no) => new GLTFLoader().parse(buf, '', (g: any) => ok(g.scene), no));
    } else if (head.startsWith('Kaydara') || head.startsWith('; FBX')) model = new FBXLoader().parse(buf, '');
    else if (/^\s*(#|v |o |g |mtllib)/.test(head) || /\nv /.test(head)) model = new OBJLoader().parse(new TextDecoder().decode(buf));
    else model = new THREE.Mesh(new STLLoader().parse(buf));
    return { model, info };
  } catch {
    throw new Error(`Your star file could not be read (${info}). Re-export it as an uncompressed GLB.`);
  }
}

/** Returns the supplied star, unit-sized and facing the camera. There is deliberately no substitute model. */
export async function loadStar(url: string) {
  if (!url) throw new Error('Connect your star model to see the 3D stars.');
  const { model, info } = await parse(url);
  let count = 0;
  model.traverse((o: any) => {
    if (!o.isMesh || !o.geometry?.attributes?.position?.count) return;
    if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals();
    count++;
  });
  model.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const longest = Math.max(size.x, size.y, size.z);
  if (!count || !Number.isFinite(longest) || longest <= 0) throw new Error(`Your star file has no visible mesh (${info}). Re-export it as an uncompressed GLB.`);
  const center = box.getCenter(new THREE.Vector3());
  const shift = new THREE.Group();
  shift.position.copy(center).multiplyScalar(-1);
  shift.add(model);
  const orient = new THREE.Group();
  orient.add(shift);
  // Face the thinnest axis toward the camera.
  if (size.y < size.x && size.y < size.z) orient.rotation.x = Math.PI / 2;
  else if (size.x < size.y && size.x < size.z) orient.rotation.y = Math.PI / 2;
  const unit = new THREE.Group();
  unit.scale.setScalar(1 / longest);
  unit.add(orient);
  return unit;
}
