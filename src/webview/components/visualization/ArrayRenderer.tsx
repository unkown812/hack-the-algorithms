import type { FunctionComponent } from 'react';
import type { ArrayState, VisualStateType } from '../../../core/visualization/types';

type Props = {
  array: ArrayState;
  barWidth?: number;
  barGap?: number;
  maxHeight?: number;
  showValues?: boolean;
  showIndices?: boolean;
};

const STATE_COLORS: Record<VisualStateType, string> = {
  default: '#3f3f3d',
  active: '#e9ebdf',
  comparing: '#ced0c6',
  selected: '#d8e6f3',
  swapping: '#e2a48f',
  updated: '#a8c3a0',
  sorted: '#a8c3a0',
  found: '#a8c3a0',
  eliminated: '#666a68',
};

export const ArrayRenderer: FunctionComponent<Props> = ({
  array,
  barWidth = 28,
  barGap = 6,
  maxHeight = 220,
  showValues = true,
  showIndices = true,
}) => {
  const values = array.values;
  const maxVal = values.length > 0 ? Math.max(...values) : 1;
  const containerWidth = values.length * (barWidth + barGap) + barGap;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 12,
        padding: 16,
        backgroundColor: '#242424',
        border: '1px solid #3f3f3d',
        borderRadius: 0,
        minHeight: maxHeight + 120,
      }}
    >
      <svg
        width={containerWidth}
        height={maxHeight + 60}
        style={{ display: 'block', backgroundColor: '#0e0e0e', borderRadius: 4 }}
      >
        {values.map((value, index) => {
          const style = array.elementStyles[index];
          const state = style?.state ?? 'default';
          const color = STATE_COLORS[state] ?? STATE_COLORS.default;
          const barHeight = maxVal > 0 ? (value / maxVal) * maxHeight : 0;
          const x = index * (barWidth + barGap) + barGap;
          const y = maxHeight - barHeight + 30;

          return (
            <g key={index}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={color}
                rx={3}
                style={{ transition: 'fill 0.2s, height 0.2s' }}
              />
              {showValues && barHeight > 10 && (
                <text
                  x={x + barWidth / 2}
                  y={y - 6}
                  textAnchor="middle"
                  fill="#e9ebdf"
                  fontSize={10}
                  fontFamily="monospace"
                  fontWeight={400}
                >
                  {value}
                </text>
              )}
              {showIndices && (
                <text
                  x={x + barWidth / 2}
                  y={maxHeight + 55}
                  textAnchor="middle"
                  fill="#b6b8af"
                  fontSize={11}
                  fontFamily="monospace"
                >
                  {index}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
