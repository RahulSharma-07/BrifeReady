'use client';

const STEPS = ['Welcome', 'Problem', 'Solution', 'Workflow', 'Start'];

export default function OnboardingProgress({ currentStep }: { currentStep: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, gap: 0 }}>
      {STEPS.map((label, i) => {
        const done = i < currentStep;
        const active = i === currentStep;
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 26, height: 26, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, background: done || active ? '#27187E' : '#E6E5F0', color: done || active ? 'white' : '#B8B7C4', transition: 'all 0.3s', boxShadow: active ? '0 0 0 3px rgba(39,24,126,0.15)' : 'none', flexShrink: 0 }}>
                {done ? '✓' : i + 1}
              </div>
              <span style={{ fontSize: 9, fontWeight: active ? 700 : 400, color: active ? '#27187E' : done ? '#69677D' : '#B8B7C4', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div style={{ width: 28, height: 2, background: done ? '#27187E' : '#E6E5F0', transition: 'background 0.3s', margin: '0 2px', marginBottom: 14, flexShrink: 0 }} />
            )}
          </div>
        );
      })}
    </div>
  );
}
