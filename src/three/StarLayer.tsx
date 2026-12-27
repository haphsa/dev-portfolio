import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { chromeEnvironment, chromeMaterial, loadStar } from './chrome';
import { assets, reducedMotion } from '../app-data';

type Star = { mesh: any; spin: number; boost: number; lit: boolean };
const TURN = Math.PI * 2;

/** One canvas that draws the supplied star model on every [data-star] anchor. */
export function StarLayer({ scope, onError }: { scope: string; onError: (m: string) => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const scopeRef = useRef(scope);
  scopeRef.current = scope;

  useEffect(() => {
    let renderer: any;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: ref.current!, alpha: true, antialias: true });
    } catch {
      onError('3D is unavailable in this browser.');
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.autoClear = false;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const scene = new THREE.Scene();
    scene.environment = chromeEnvironment(renderer);
    const violet = new THREE.DirectionalLight('#8b5cf6', 1.4);
    violet.position.set(1, -0.6, 0.4);
    scene.add(violet);
    const silver = chromeMaterial();
    const glow = chromeMaterial();
    glow.color.set('#b59cff');
    glow.emissive.set('#3c1d8c');
    glow.emissiveIntensity = 0.55;
    const camera = new THREE.PerspectiveCamera(28, 1, 10, 20000);
    const pointer = { x: -999, y: -999 };
    const onMove = (e: PointerEvent) => { pointer.x = e.clientX; pointer.y = e.clientY; };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onMove, { passive: true });
    const resize = () => {
      const w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.set(w / 2, -h / 2, h / 2 / Math.tan((14 * Math.PI) / 180));
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);

    let base: any = null;
    let dead = false;
    let frame = 0;
    const stars = new Map<Element, Star>();
    loadStar(assets.star)
      .then((m) => { base = m; document.documentElement.classList.add('stars-ready'); })
      .catch((e) => onError(e instanceof Error ? e.message : 'The star model could not be read.'));

    const paint = (mesh: any, material: any) => mesh.traverse((o: any) => { if (o.isMesh) o.material = material; });

    const tick = (ms: number) => {
      if (dead) return;
      frame = requestAnimationFrame(tick);
      if (!base || document.hidden) return;
      const t = reducedMotion ? 0 : ms / 1000;
      const anchors = Array.from(document.querySelectorAll<HTMLElement>('[data-star]'));
      stars.forEach((s, el) => { if (!el.isConnected) { scene.remove(s.mesh); stars.delete(el); } });
      const content: any[] = [];
      const nav: any[] = [];
      anchors.forEach((el, i) => {
        let s = stars.get(el);
        if (!s) {
          const mesh = new THREE.Group();
          mesh.add(base.clone());
          paint(mesh, silver);
          scene.add(mesh);
          s = { mesh, spin: 0, boost: 0, lit: false };
          stars.set(el, s);
        }
        const kind = el.dataset.star;
        const isNav = kind === 'nav';
        const mode = scopeRef.current;
        const r = el.getBoundingClientRect();
        const inView = !!el.closest('.expanded');
        s.mesh.visible = false;
        if (mode === 'menu' || r.width <= 2 || (!isNav && (mode === 'grid') === inView)) return;
        (isNav ? nav : content).push(s.mesh);
        const navButton = isNav ? el.parentElement! : null;
        const hoverTarget = navButton ?? el.closest('.thumb');
        const lit = !!navButton?.classList.contains('lit');
        if (lit !== s.lit) { s.lit = lit; paint(s.mesh, lit ? glow : silver); }
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const dx = pointer.x - cx, dy = pointer.y - cy;
        const hot = hoverTarget ? hoverTarget.matches(':hover, :focus-visible') : Math.hypot(dx, dy) < r.width * 0.55;
        s.boost += ((hot && !reducedMotion ? 1 : 0) - s.boost) * 0.08;
        if (hot && !reducedMotion) s.spin += s.boost * (isNav ? 0.085 : 0.035);
        else s.spin += (Math.round(s.spin / TURN) * TURN - s.spin) * 0.06;
        const move = reducedMotion || coarsePointer ? 0 : 1;
        const px = (dx / window.innerWidth) * move, py = (dy / window.innerHeight) * move;
        const phase = i * 1.7;
        const [rx, ry, rz] = (el.dataset.rot || (kind === 'big' ? '-0.12,-0.42,0.28' : '-0.08,0.25,0')).split(',').map(Number);
        const float = coarsePointer ? 0 : Math.sin(t * 0.8 + phase) * (isNav ? 2 : 6);
        s.mesh.position.set(cx + px * (isNav ? 5 : 14), -(cy + float + py * (isNav ? 4 : 8)), 0);
        s.mesh.scale.setScalar(Math.min(r.width, r.height) * (1 + s.boost * (isNav ? 0.18 : 0.07)));
        s.mesh.rotation.set(
          rx + py * 0.7 + Math.sin(t * 0.5 + phase) * 0.12,
          ry + px * 0.9 + Math.sin(t * 0.37 + phase) * 0.3 + s.spin,
          rz + Math.sin(t * 0.3 + phase) * 0.07,
        );
      });

      // Section stars are clipped to their scrolling area so they never ride over the dock or header.
      const W = window.innerWidth, H = window.innerHeight;
      renderer.setScissorTest(false);
      renderer.clear();
      const box = scopeRef.current === 'view' ? document.querySelector('.ex-body')?.getBoundingClientRect() : null;
      const top = box ? box.top : 0;
      const bottom = box ? box.bottom : document.querySelector('.dock')?.getBoundingClientRect().top ?? H;
      renderer.setScissorTest(true);
      renderer.setScissor(0, H - bottom, W, Math.max(0, bottom - top));
      content.forEach((m) => { m.visible = true; });
      renderer.render(scene, camera);
      content.forEach((m) => { m.visible = false; });
      renderer.setScissorTest(false);
      renderer.clearDepth();
      nav.forEach((m) => { m.visible = true; });
      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      dead = true;
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
      window.removeEventListener('resize', resize);
      silver.dispose();
      glow.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={ref} className="star-layer" aria-hidden="true" />;
}
