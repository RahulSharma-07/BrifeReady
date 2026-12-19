'use client';

/**
 * AnimatedOrb — pure CSS animated glass orb matching landing page aesthetics.
 * Zero dependencies, zero network requests, zero build errors.
 */
export default function SplineScene() {
  return (
    <div
      style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}
      aria-hidden="true"
    >
      <style>{`
        @keyframes orb-float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-18px); }
        }
        @keyframes orb-float-sm {
          0%, 100% { transform: translateY(0px) scale(1); }
          50%       { transform: translateY(-10px) scale(1.04); }
        }
        @keyframes prism-sway {
          0%, 100% { transform: rotate(4deg) skewY(-2deg); }
          50%       { transform: rotate(5.5deg) skewY(-3deg); }
        }
        @keyframes glint-pulse {
          0%, 100% { opacity: 0.55; height: 61%; }
          50%       { opacity: 0.9;  height: 65%; }
        }
        @keyframes ring-breathe {
          0%, 100% { opacity: 0.18; transform: scale(1) rotate(0deg); }
          50%       { opacity: 0.35; transform: scale(1.05) rotate(5deg); }
        }
        @keyframes ring-breathe-2 {
          0%, 100% { opacity: 0.14; transform: scale(1) rotate(0deg); }
          50%       { opacity: 0.28; transform: scale(1.06) rotate(-6deg); }
        }
        @keyframes particle-rise {
          0%        { transform: translateY(0) translateX(0); opacity: 0; }
          15%       { opacity: 0.8; }
          85%       { opacity: 0.4; }
          100%      { transform: translateY(-90px) translateX(12px); opacity: 0; }
        }
        @keyframes bg-shift {
          0%, 100% { opacity: 0.4; }
          50%       { opacity: 0.65; }
        }
      `}</style>

      {/* Background radial glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 65% 40%, rgba(216,207,238,0.55), rgba(235,231,245,0.18) 45%, transparent 72%)',
        animation: 'bg-shift 8s ease-in-out infinite',
      }} />

      {/* ── Main large orb ── */}
      <div style={{
        position: 'absolute',
        top: '8%', right: '0%',
        width: '70%', aspectRatio: '1 / 1',
        borderRadius: '50%',
        border: '1px solid rgba(255,255,255,0.78)',
        background: [
          'radial-gradient(ellipse at 29% 21%, rgba(255,255,255,0.98) 0 3%, rgba(255,255,255,0.48) 9%, transparent 23%)',
          'radial-gradient(ellipse at 72% 73%, rgba(140,124,191,0.75), transparent 40%)',
          'radial-gradient(ellipse at 30% 74%, rgba(191,179,226,0.93), transparent 47%)',
          'radial-gradient(ellipse at 72% 24%, rgba(238,231,250,0.99), transparent 47%)',
          'radial-gradient(circle at 50% 45%, #faf8ff 0, #ddd5f1 37%, #9d8bc8 69%, #61538b 100%)',
        ].join(', '),
        boxShadow: [
          'inset -21px -24px 39px rgba(48,39,82,0.25)',
          'inset 12px 12px 25px rgba(255,255,255,0.84)',
          '0 25px 54px rgba(76,62,120,0.2)',
          '0 4px 13px rgba(255,255,255,0.78)',
        ].join(', '),
        animation: 'orb-float 9s ease-in-out infinite',
      }}>
        {/* Inner ring 1 */}
        <div style={{
          position: 'absolute', inset: '11px 29px 18px 17px',
          border: '1px solid rgba(255,255,255,0.58)', borderRadius: '50%',
          animation: 'ring-breathe 6s ease-in-out infinite',
        }} />
        {/* Inner ring 2 */}
        <div style={{
          position: 'absolute', inset: '30px 17px 28px 36px',
          border: '1px solid rgba(75,58,124,0.21)', borderRadius: '50%',
          animation: 'ring-breathe-2 8s ease-in-out infinite 1s',
        }} />
      </div>

      {/* ── Small floating orb ── */}
      <div style={{
        position: 'absolute',
        top: '17%', right: '31%',
        width: '19%', aspectRatio: '1 / 1',
        borderRadius: '50%',
        border: '1px solid rgba(255,255,255,0.74)',
        background: 'radial-gradient(circle at 32% 28%, #fff 0 6%, rgba(255,255,255,0.6) 19%, rgba(205,194,232,0.28) 54%, transparent 73%)',
        boxShadow: '0 0 26px rgba(255,255,255,0.66), inset 1px 2px 8px rgba(255,255,255,0.86)',
        animation: 'orb-float-sm 7s ease-in-out infinite 1.5s',
      }} />

      {/* ── Reeded prism ── */}
      <div style={{
        position: 'absolute',
        top: '1%', right: '20%',
        width: '56%', height: '84%',
        overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.88)',
        borderRadius: '48% 48% 24px 24px / 17% 17% 24px 24px',
        background: [
          'linear-gradient(104deg, rgba(255,255,255,0.55), transparent 19%, rgba(255,255,255,0.29) 40%, transparent 57%, rgba(255,255,255,0.42) 81%, rgba(255,255,255,0.2))',
          'repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0 7px, rgba(255,255,255,0.71) 8px 10px, rgba(150,131,192,0.18) 11px 13px, rgba(255,255,255,0.2) 14px 17px)',
        ].join(', '),
        boxShadow: [
          'inset 12px 0 19px rgba(255,255,255,0.69)',
          'inset -14px 0 23px rgba(75,58,124,0.12)',
          'inset 0 2px 8px rgba(255,255,255,0.9)',
          '0 21px 42px rgba(65,50,108,0.14)',
        ].join(', '),
        backdropFilter: 'blur(2px) saturate(1.5)',
        WebkitBackdropFilter: 'blur(2px) saturate(1.5)',
        animation: 'prism-sway 11s ease-in-out infinite',
      }}>
        {/* Prism highlight */}
        <div style={{
          position: 'absolute', inset: 0,
          background: [
            'linear-gradient(110deg, transparent 17%, rgba(255,255,255,0.66) 20%, rgba(255,255,255,0.06) 23%, transparent 34%)',
            'linear-gradient(78deg, transparent 66%, rgba(255,255,255,0.54) 69%, rgba(255,255,255,0.08) 72%, transparent 85%)',
          ].join(', '),
        }} />
        {/* Prism center glow */}
        <div style={{
          position: 'absolute', top: '-10%', bottom: '-10%', left: '47%',
          width: '17%', borderRadius: '50%',
          background: 'rgba(255,255,255,0.42)', filter: 'blur(18px)',
        }} />
      </div>

      {/* ── Prism edge glint ── */}
      <div style={{
        position: 'absolute', top: '10%', right: '12%',
        width: 3, borderRadius: '50%',
        background: 'rgba(255,255,255,0.82)', filter: 'blur(3px)',
        transform: 'rotate(4deg)',
        animation: 'glint-pulse 5s ease-in-out infinite',
      }} />

      {/* ── Floating particles ── */}
      {[
        { right: '18%', bottom: '28%', size: 5, delay: '0s',   dur: '4.2s' },
        { right: '34%', bottom: '18%', size: 3, delay: '1.2s', dur: '5.1s' },
        { right: '12%', bottom: '45%', size: 4, delay: '2.4s', dur: '4.7s' },
        { right: '28%', bottom: '35%', size: 3, delay: '0.8s', dur: '6.0s' },
        { right: '22%', bottom: '55%', size: 2, delay: '3.1s', dur: '5.4s' },
        { right: '40%', bottom: '42%', size: 2, delay: '1.9s', dur: '4.9s' },
      ].map(({ right, bottom, size, delay, dur }, i) => (
        <div key={i} style={{
          position: 'absolute', right, bottom,
          width: size, height: size, borderRadius: '50%',
          background: 'rgba(140,120,190,0.75)',
          boxShadow: '0 0 6px rgba(140,120,190,0.5)',
          animation: `particle-rise ${dur} ease-in-out infinite ${delay}`,
        }} />
      ))}
    </div>
  );
}
