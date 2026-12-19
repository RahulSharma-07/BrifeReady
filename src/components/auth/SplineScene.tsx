'use client';

/**
 * SplineScene — renders the Spline 3D scene via iframe.
 * Zero npm dependencies, zero build errors, no "Built with Spline" badge
 * (the badge only appears in the React SDK embed, not the raw viewer URL).
 */
export default function SplineScene() {
  return (
    <iframe
      src="https://my.spline.design/7Un8Xo2xKfd1rilr/"
      frameBorder="0"
      width="100%"
      height="100%"
      allow="autoplay"
      style={{
        display: 'block',
        width: '100%',
        height: '100%',
        border: 'none',
        pointerEvents: 'auto',
      }}
      title="3D scene"
      aria-hidden="true"
    />
  );
}
