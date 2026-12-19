'use client';

import { useEffect, useRef, useState } from 'react';
import type { Object3D } from 'three';

export default function SplineScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let animId = 0;
    let disposed = false;

    async function init() {
      try {
        const THREE = await import('three');
        const { OrbitControls } = await import(
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-ignore
          'three/examples/jsm/controls/OrbitControls.js'
        ) as { OrbitControls: new (camera: import('three').Camera, domElement: HTMLElement) => { update(): void; dispose(): void; enableDamping: boolean; dampingFactor: number; enableZoom: boolean; enablePan: boolean } };
        const { default: SplineLoader } = await import('@splinetool/loader');

        if (disposed || !mount) return;

        // Use actual rendered dimensions after mount
        const W = mount.offsetWidth  || 500;
        const H = mount.offsetHeight || 600;

        // ── Camera ──────────────────────────────────────────
        const camera = new THREE.OrthographicCamera(
          W / -2, W / 2, H / 2, H / -2, -100000, 100000
        );
        camera.position.set(88.3, -28.67, 1000);
        camera.quaternion.setFromEuler(new THREE.Euler(0, 0, 0));

        // ── Scene ────────────────────────────────────────────
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xf2eff8); // matches landing lavender

        // ── Renderer ─────────────────────────────────────────
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(W, H);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFShadowMap;

        // Style the canvas so it fills the container
        renderer.domElement.style.display = 'block';
        renderer.domElement.style.width   = '100%';
        renderer.domElement.style.height  = '100%';

        mount.appendChild(renderer.domElement);

        // ── Load Spline scene ─────────────────────────────────
        const loader = new SplineLoader();
        loader.load(
          'https://prod.spline.design/7Un8Xo2xKfd1rilr/scene.splinecode',
          (splineScene: { uuid: string }) => {
            // splineScene is a THREE.Object3D (or Group) at runtime
            if (!disposed) {
          scene.add(splineScene as unknown as Object3D);
              setLoaded(true);
            }
          }
        );

        // ── Orbit controls ────────────────────────────────────
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping  = true;
        controls.dampingFactor  = 0.125;
        controls.enableZoom     = false; // keep it clean — no scroll-zoom
        controls.enablePan      = false;

        // ── Resize ────────────────────────────────────────────
        const ro = new ResizeObserver(() => {
          if (!mount) return;
          const nw = mount.offsetWidth;
          const nh = mount.offsetHeight;
          if (!nw || !nh) return;
          camera.left   = nw / -2;
          camera.right  = nw / 2;
          camera.top    = nh / 2;
          camera.bottom = nh / -2;
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh);
        });
        ro.observe(mount);

        // ── Animate ───────────────────────────────────────────
        function animate() {
          if (disposed) return;
          animId = requestAnimationFrame(animate);
          controls.update();
          renderer.render(scene, camera);
        }
        animate();

        // ── Cleanup ───────────────────────────────────────────
        (mount as HTMLElement & { _threeCleanup?: () => void })._threeCleanup = () => {
          disposed = true;
          cancelAnimationFrame(animId);
          ro.disconnect();
          controls.dispose();
          renderer.dispose();
          if (renderer.domElement.parentNode) {
            renderer.domElement.parentNode.removeChild(renderer.domElement);
          }
        };
      } catch (err) {
        console.error('[SplineScene] Failed to load:', err);
      }
    }

    // Small delay so the container has been painted and has real dimensions
    const timer = setTimeout(init, 50);

    return () => {
      clearTimeout(timer);
      disposed = true;
      cancelAnimationFrame(animId);
      const m = mount as HTMLElement & { _threeCleanup?: () => void };
      m._threeCleanup?.();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        // Lavender fallback visible while loading
        background: 'linear-gradient(145deg, #f2eff8 0%, #ddd5f1 60%, #c3b6e8 100%)',
      }}
      aria-hidden="true"
    >
      {/* Loading shimmer */}
      {!loaded && (
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 11, color: 'rgba(89,72,142,0.5)', letterSpacing: '0.08em',
          fontFamily: 'inherit',
        }}>
          Loading 3D scene…
        </div>
      )}
    </div>
  );
}
