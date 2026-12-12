'use client';

import { CheckCircle2, AlertTriangle, HelpCircle } from 'lucide-react';
import type { AnalysisResult } from '@/types/analysis';

interface Props {
  analysis: AnalysisResult;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const CARDS = [
  { key: 'confirmed', label: 'Clear',   sub: 'Requirements that are well defined.',  Icon: CheckCircle2, ic: '#10B981', ib: '#ECFDF5', bd: '#A7F3D0', ab: '#10B981', dk: '#bg-green' },
  { key: 'missing',  label: 'Missing', sub: 'Key details not provided.',             Icon: AlertTriangle, ic: '#F59E0B', ib: '#FFFBEB', bd: '#FDE68A', ab: '#F59E0B', dk: 'amber' },
  { key: 'unclear',  label: 'Unclear', sub: 'Ambiguous or vague requests.',          Icon: HelpCircle,    ic: '#EF4444', ib: '#FEF2F2', bd: '#FECACA', ab: '#EF4444', dk: 'red' },
];

export default function SummaryCards({ analysis, activeTab, onTabChange }: Props) {
  const counts: Record<string, number> = {
    confirmed: analysis.confirmed.length,
    missing:   analysis.missing.length,
    unclear:   analysis.unclear.length,
  };
  const previews: Record<string, string[]> = {
    confirmed: analysis.confirmed.slice(0, 3).map((c) => c.title),
    missing:   analysis.missing.slice(0, 3).map((m) => m.decision),
    unclear:   analysis.unclear.slice(0, 3).map((u) => u.title),
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
      {CARDS.map(({ key, label, sub, Icon, ic, ib, bd, ab }) => {
        const active = activeTab === key;
        const items = previews[key];
        const count = counts[key];
        return (
          <button
            key={key}
            onClick={() => onTabChange(key)}
            style={{
              textAlign: 'left', borderRadius: 12, padding: '14px 15px',
              background: 'white', cursor: 'pointer',
              border: active ? `2px solid ${ab}` : `1px solid ${bd}`,
              boxShadow: active ? `0 0 0 3px ${ic}18` : '0 1px 3px rgba(0,0,0,0.04)',
              transition: 'all 0.15s',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: ib, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={14} color={ic} />
                </div>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#1A2332' }}>{label}</span>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 20, background: ib, color: ic }}>{count}</span>
            </div>
            <p style={{ fontSize: 11, color: '#6B7280', marginLeft: 36, marginBottom: 10 }}>{sub}</p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 }}>
              {items.map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <div style={{ width: 5, height: 5, borderRadius: '50%', background: ic, flexShrink: 0 }} />
                  <span style={{ fontSize: 11, color: '#374151', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item}</span>
                </li>
              ))}
              {count > 3 && <li style={{ fontSize: 11, color: '#9CA3AF', paddingLeft: 12 }}>+{count - 3} more</li>}
              {count === 0 && <li style={{ fontSize: 11, color: '#9CA3AF', fontStyle: 'italic' }}>None detected</li>}
            </ul>
          </button>
        );
      })}
    </div>
  );
}
