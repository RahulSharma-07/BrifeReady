'use client';

import { useEffect, useRef } from 'react';
import type { Object3D } from 'three';

export default function SplineScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let animId = 0;
    let disposed = false;

    (async () => {
      const THREE          = await import('three');
      // @ts-expect-error – typings for OrbitControls path differ by version
      const { OrbitControls }     = await import('three/examples/jsm/controls/OrbitControls.js');
      const { default: SplineLoader } = await import('@splinetool/loader');

      if (disposed) return;

      const W = mount.clientWidth  || 500;
      const H = mount.clientHeight || 600;

      // ── Camera ────────────────────────────────────────────
      const camera = new THREE.OrthographicCamera(
        W / -2, W / 2, H / 2, H / -2, -100000, 100000
      );
      camera.position.set(88.3, -28.67, 1000);
      camera.quaternion.setFromEuler(new THREE.Euler(0, 0, 0));

      // ── Scene ─────────────────────────────────────────────
      const scene = new THREE.Scene();
      scene.background = null; // transparent — no grey bg, no Spline badge

      // ── Load Spline scene ──────────────────────────────────
      const loader = new SplineLoader();
      loader.load(
        'https://prod.spline.design/7Un8Xo2xKfd1rilr/scene.splinecode',
        (splineScene: Object3D) => {
          if (!disposed) scene.add(splineScene);
        }
      );

      // ── Renderer ───────────────────────────────────────────
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(W, H);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;
      renderer.setClearAlpha(0);
      mount.appendChild(renderer.domElement);

      // ── Orbit controls ─────────────────────────────────────
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.125;

      // ── Resize via ResizeObserver ──────────────────────────
      const ro = new ResizeObserver(() => {
        const nw = mount.clientWidth;
        const nh = mount.clientHeight;
        camera.left   = nw / -2;
        camera.right  = nw / 2;
        camera.top    = nh / 2;
        camera.bottom = nh / -2;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      });
      ro.observe(mount);

      // ── Animate ────────────────────────────────────────────
      function animate() {
        animId = requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
      }
      animate();

      // ── Cleanup ────────────────────────────────────────────
      (mount as HTMLElement & { _dispose?: () => void })._dispose = () => {
        disposed = true;
        cancelAnimationFrame(animId);
        ro.disconnect();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      const m = mount as HTMLElement & { _dispose?: () => void };
      m._dispose?.();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{ width: '100%', height: '100%', display: 'block', overflow: 'hidden' }}
      aria-hidden="true"
    />
  );
}
