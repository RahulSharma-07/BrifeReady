'use client';

import dynamic from 'next/dynamic';

// Load Spline client-side only — uses browser APIs
const Spline = dynamic(
  () => import('@splinetool/react-spline').then((mod) => mod.default ?? mod),
  {
    ssr: false,
    loading: () => (
      <div style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(145deg, #f2eff8 0%, #ddd5f1 60%, #c3b6e8 100%)',
      }} />
    ),
  }
);

export default function SplineScene() {
  return (
    <div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
      <Spline
        scene="https://prod.spline.design/7Un8Xo2xKfd1rilr/scene.splinecode"
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}
