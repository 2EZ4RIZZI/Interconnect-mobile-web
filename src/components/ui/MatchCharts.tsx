import React from 'react';

interface RadialMatchProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  subtitle?: string;
}

export const RadialMatch: React.FC<RadialMatchProps> = ({
  percentage,
  size = 114,
  strokeWidth = 9,
  subtitle = 'Match',
}) => {
  const clamped = Math.max(0, Math.min(100, percentage));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        borderRadius: '50%',
        backgroundColor: 'var(--neu-surface)',
        boxShadow: 'var(--neu-raised)',
        padding: '4px',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
      aria-label={`${clamped}% qualification match`}
    >
      <svg
        width={size - 8}
        height={size - 8}
        viewBox={`0 0 ${size} ${size}`}
        style={{ transform: 'rotate(-90deg)' }}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(220, 227, 232, 0.8)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--deep-storm-blue)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.6s cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          width: size * 0.64,
          height: size * 0.64,
          borderRadius: '50%',
          backgroundColor: 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255, 255, 255, 0.95)',
          boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.9)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          lineHeight: 1.05,
        }}
      >
        <span
          className="font-brand"
          style={{ fontSize: size * 0.22, color: 'var(--deep-storm-blue)' }}
        >
          {clamped}%
        </span>
        <span
          style={{
            fontSize: '10.5px',
            fontWeight: 500,
            color: 'var(--soft-gray)',
            marginTop: '2px',
          }}
        >
          {subtitle}
        </span>
      </div>
    </div>
  );
};

interface CompatibilityRadarProps {
  metrics: {
    label: string;
    studentScore: number;
    benchmarkScore: number;
  }[];
}

export const CompatibilityRadar: React.FC<CompatibilityRadarProps> = ({ metrics }) => {
  const width = 304;
  const height = 248;
  const cx = width / 2;
  const cy = height / 2 + 4;
  const maxR = 66;
  const levels = [0.25, 0.5, 0.75, 1];
  const count = metrics.length;

  const pointAt = (index: number, ratio: number) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    return {
      angle,
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio,
    };
  };

  const toPolygon = (values: number[]) =>
    values
      .map((val, i) => {
        const pt = pointAt(i, Math.max(0.1, Math.min(1, val / 100)));
        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      })
      .join(' ');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <svg
        width="100%"
        style={{ maxWidth: `${width}px`, height: 'auto' }}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Compatibility Radar Chart"
      >
        {levels.map((lvl) => (
          <polygon
            key={lvl}
            points={metrics
              .map((_, i) => {
                const p = pointAt(i, lvl);
                return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
              })
              .join(' ')}
            fill={lvl === 1 ? 'rgba(255, 255, 255, 0.45)' : 'none'}
            stroke="var(--mist-gray)"
            strokeWidth={1}
          />
        ))}

        {metrics.map((_, i) => {
          const edge = pointAt(i, 1);
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={edge.x}
              y2={edge.y}
              stroke="var(--mist-gray)"
              strokeWidth={1}
            />
          );
        })}

        <polygon
          points={toPolygon(metrics.map((m) => m.benchmarkScore))}
          fill="rgba(130, 153, 170, 0.14)"
          stroke="var(--slate-blue)"
          strokeWidth={1.5}
          strokeDasharray="4 3"
        />

        <polygon
          points={toPolygon(metrics.map((m) => m.studentScore))}
          fill="rgba(52, 73, 94, 0.2)"
          stroke="var(--deep-storm-blue)"
          strokeWidth={2.2}
        />

        {metrics.map((m, i) => {
          const p = pointAt(i, m.studentScore / 100);
          return (
            <circle
              key={m.label}
              cx={p.x}
              cy={p.y}
              r={3.8}
              fill="var(--pure-white)"
              stroke="var(--deep-storm-blue)"
              strokeWidth={2}
            />
          );
        })}

        {metrics.map((m, i) => {
          const p = pointAt(i, 1.24);
          const cos = Math.cos(p.angle);
          const anchor = cos > 0.35 ? 'start' : cos < -0.35 ? 'end' : 'middle';
          const dx = cos > 0.35 ? 6 : cos < -0.35 ? -6 : 0;
          return (
            <text
              key={m.label}
              x={p.x + dx}
              y={p.y}
              textAnchor={anchor}
              dominantBaseline="middle"
              fill="var(--charcoal)"
              fontSize="11"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              {m.label}
            </text>
          );
        })}
      </svg>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '2px', fontSize: '11.5px', color: 'var(--soft-gray)' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--deep-storm-blue)' }} />
          Your Profile
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: 10, height: 10, borderRadius: 3, border: '1.5px dashed var(--slate-blue)', background: 'rgba(130,153,170,0.2)' }} />
          Role Target
        </span>
      </div>
    </div>
  );
};
