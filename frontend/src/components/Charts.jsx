import React, { useState } from 'react';

export function TrendLineChart({
  data = [],
  valueKey = 'score',
  secondaryKey,
  labelKey = 'week',
  height = 200,
  primaryColor = '#111111',
  secondaryColor = '#548361',
  unit = '%'
}) {
  const [hoverIdx, setHoverIdx] = useState(null);
  if (!data.length) return null;

  const width = 560;
  const padLeft = 36;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 30;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const allValues = data.flatMap((d) =>
    secondaryKey ? [d[valueKey], d[secondaryKey]] : [d[valueKey]]
  );
  const minVal = Math.max(0, Math.floor((Math.min(...allValues) - 10) / 10) * 10);
  const maxVal = Math.min(100, Math.ceil((Math.max(...allValues) + 8) / 10) * 10) || 100;
  const range = Math.max(10, maxVal - minVal);

  const getX = (idx) =>
    data.length === 1 ? padLeft + innerW / 2 : padLeft + (idx / (data.length - 1)) * innerW;
  const getY = (val) => padTop + innerH - ((val - minVal) / range) * innerH;

  const buildPath = (key) =>
    data
      .map((d, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx).toFixed(1)} ${getY(d[key]).toFixed(1)}`)
      .join(' ');

  const gridTicks = [minVal, Math.round(minVal + range / 2), maxVal];
  const activePoint = hoverIdx !== null ? data[hoverIdx] : data[data.length - 1];

  return (
    <div>
      <div className="flex-between" style={{ marginBottom: '0.6rem', fontSize: '0.82rem' }}>
        <span className="font-mono text-muted">
          {activePoint[labelKey]}: <strong style={{ color: 'var(--ink-primary)' }}>{activePoint[valueKey]}{unit}</strong>
          {secondaryKey && (
            <>
              {' · '}Retention:{' '}
              <strong style={{ color: secondaryColor }}>{activePoint[secondaryKey]}{unit}</strong>
            </>
          )}
        </span>
        <span className="text-muted" style={{ fontSize: '0.76rem' }}>
          Hover points to inspect
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: '100%', height: 'auto', overflow: 'visible' }}
        role="img"
        aria-label="Trend chart"
      >
        {gridTicks.map((tick) => {
          const y = getY(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                x2={width - padRight}
                y1={y}
                y2={y}
                stroke="#E6E5DF"
                strokeDasharray="3 3"
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="#767670"
                fontFamily="JetBrains Mono, monospace"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {secondaryKey && (
          <path
            d={buildPath(secondaryKey)}
            fill="none"
            stroke={secondaryColor}
            strokeWidth="2"
            strokeDasharray="5 4"
          />
        )}

        <path d={buildPath(valueKey)} fill="none" stroke={primaryColor} strokeWidth="2.4" />

        {data.map((d, idx) => {
          const cx = getX(idx);
          const cy = getY(d[valueKey]);
          const isHovered = hoverIdx === idx;
          return (
            <g key={d[labelKey]}>
              <text
                x={cx}
                y={height - 8}
                textAnchor="middle"
                fontSize="10.5"
                fill="#767670"
                fontFamily="JetBrains Mono, monospace"
              >
                {d[labelKey]}
              </text>
              {secondaryKey && (
                <circle
                  cx={cx}
                  cy={getY(d[secondaryKey])}
                  r={isHovered ? 4.5 : 3}
                  fill={secondaryColor}
                />
              )}
              <circle
                cx={cx}
                cy={cy}
                r={isHovered ? 5.5 : 3.8}
                fill={isHovered ? '#E46A32' : '#FFFFFF'}
                stroke={primaryColor}
                strokeWidth="2"
              />
              <rect
                x={cx - 22}
                y={padTop}
                width={44}
                height={innerH + 16}
                fill="transparent"
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoverIdx(idx)}
                onMouseLeave={() => setHoverIdx(null)}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function HorizontalBarList({ items = [], valueSuffix = '%', max = 100 }) {
  return (
    <div className="stack-sm">
      {items.map((item) => {
        const pct = Math.max(0, Math.min(100, Math.round((item.value / max) * 100)));
        return (
          <div key={item.label} className="stack-xs">
            <div className="flex-between" style={{ fontSize: '0.84rem' }}>
              <span>{item.label}</span>
              <span className="font-mono" style={{ fontWeight: 600 }}>
                {item.value}
                {valueSuffix}
              </span>
            </div>
            <div className="progress-track">
              <div
                className={`progress-fill ${item.tone || ''}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
