'use client';

import { CheckCircle2, AlertTriangle, HelpCircle } from 'lucide-react';
import type { AnalysisResult } from '@/types/analysis';

interface Props {
  analysis: AnalysisResult;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const CARDS = [
  { key: 'confirmed', label: 'Clear',   sub: 'Requirements that are well defined.',  Icon: CheckCircle2, ic: '#10B981', ib: '#ECFDF5', bd: '#A7F3D0', ab: '#10B981' },
  { key: 'missing',  label: 'Missing', sub: 'Key details not provided.',             Icon: AlertTriangle, ic: '#F59E0B', ib: '#FFFBEB', bd: '#FDE68A', ab: '#F59E0B' },
  { key: 'unclear',  label: 'Unclear', sub: 'Ambiguous or vague requests.',          Icon: HelpCircle,    ic: '#EF4444', ib: '#FEF2F2', bd: '#FECACA', ab: '#EF4444' },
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
    <div className="summary-cards">
      {CARDS.map(({ key, label, sub, Icon, ic, ib, bd, ab }) => {
        const active = activeTab === key;
        const items = previews[key];
        const count = counts[key];
        return (
          <button
            key={key}
            className={`summary-card${active ? ' is-active' : ''}`}
            onClick={() => onTabChange(key)}
            style={{
              textAlign: 'left', borderRadius: 12, padding: '12px 14px',
              background: 'white', cursor: 'pointer', width: '100%',
              border: active ? `2px solid ${ab}` : `1px solid ${bd}`,
              boxShadow: active ? `0 0 0 3px ${ic}18` : '0 1px 3px rgba(0,0,0,0.04)',
              transition: 'all 0.15s', overflow: 'hidden',
            }}
          >
            {/* Title row */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4, gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
                <div className="summary-card-icon" style={{ width: 26, height: 26, borderRadius: 7, background: ib, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={13} color={ic} />
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#1A2332', whiteSpace: 'nowrap' }}>{label}</span>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, padding: '1px 7px', borderRadius: 20, background: ib, color: ic, flexShrink: 0 }}>{count}</span>
            </div>

            <p style={{ fontSize: 11, color: '#6B7280', marginBottom: 8, marginLeft: 33, lineHeight: 1.4 }}>{sub}</p>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 3 }}>
              {items.map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                  <div style={{ width: 5, height: 5, borderRadius: '50%', background: ic, flexShrink: 0, marginTop: 5 }} />
                  <span style={{ fontSize: 11, color: '#374151', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' as const }}>{item}</span>
                </li>
              ))}
              {count > 3 && <li style={{ fontSize: 11, color: '#9CA3AF', paddingLeft: 11 }}>+{count - 3} more</li>}
              {count === 0 && <li style={{ fontSize: 11, color: '#9CA3AF', fontStyle: 'italic' }}>None detected</li>}
            </ul>
          </button>
        );
      })}
    </div>
  );
}
