import React from 'react';
import type { DiagramSpec } from '../types/exam';

interface MathDiagramProps {
  spec: DiagramSpec;
}

function evalLimitCurve(fnId: 'q24' | 'q36', x: number): number | null {
  if (fnId === 'q24') {
    if (Math.abs(x + 3) < 0.05) return null;
    return (x * x + 2 * x + 4) / (x + 3);
  }
  if (Math.abs(x) < 1e-4) return 1;
  const denom = 3 * x * Math.sin(2 * x);
  if (Math.abs(denom) < 1e-7) return null;
  return (2 * x * x + x * Math.sin(4 * x)) / denom;
}

function getLabelOffset(pos?: 'tr' | 'tl' | 'br' | 'bl' | 't' | 'b'): {
  dx: number;
  dy: number;
  anchor: 'start' | 'end' | 'middle';
} {
  switch (pos) {
    case 'tl':
      return { dx: -8, dy: -8, anchor: 'end' };
    case 'br':
      return { dx: 8, dy: 15, anchor: 'start' };
    case 'bl':
      return { dx: -8, dy: 15, anchor: 'end' };
    case 't':
      return { dx: 0, dy: -10, anchor: 'middle' };
    case 'b':
      return { dx: 0, dy: 16, anchor: 'middle' };
    case 'tr':
    default:
      return { dx: 8, dy: -8, anchor: 'start' };
  }
}

export const MathDiagram: React.FC<MathDiagramProps> = ({ spec }) => {
  const pad = 34;
  const xSpan = spec.xMax - spec.xMin;
  const ySpan = spec.yMax - spec.yMin;

  // For circles & ellipses, enforce strict 1:1 uniform scale so shapes are never distorted.
  const isUniform = spec.kind === 'circle' || spec.kind === 'ellipse';
  const maxDim = 340;
  const scaleX = isUniform ? maxDim / Math.max(xSpan, ySpan) : maxDim / xSpan;
  const scaleY = isUniform ? scaleX : 260 / ySpan;

  const plotW = xSpan * scaleX;
  const plotH = ySpan * scaleY;
  const svgW = plotW + pad * 2;
  const svgH = plotH + pad * 2;

  const toPxX = (x: number) => pad + (x - spec.xMin) * scaleX;
  const toPxY = (y: number) => pad + (spec.yMax - y) * scaleY;

  const xStep = spec.kind === 'limit_curve' && spec.xLabelStep ? spec.xLabelStep : xSpan > 14 ? 2 : 1;
  const yStep = spec.kind === 'limit_curve' && spec.yLabelStep ? spec.yLabelStep : ySpan > 14 ? 2 : 1;

  const xTicks: number[] = [];
  const startX = Math.ceil(spec.xMin / xStep) * xStep;
  for (let x = startX; x <= spec.xMax + 1e-6; x += xStep) {
    xTicks.push(Math.round(x * 100) / 100);
  }

  const yTicks: number[] = [];
  const startY = Math.ceil(spec.yMin / yStep) * yStep;
  for (let y = startY; y <= spec.yMax + 1e-6; y += yStep) {
    yTicks.push(Math.round(y * 100) / 100);
  }

  const axisYVisible = spec.yMin <= 0 && spec.yMax >= 0;
  const axisXVisible = spec.xMin <= 0 && spec.xMax >= 0;
  const originPxX = toPxX(0);
  const originPxY = toPxY(0);

  return (
    <figure className="my-2 rounded-xl border border-rose-100 bg-[#FFFDFD] p-2.5 sm:p-3">
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        role="img"
        aria-label={spec.caption}
        className="w-full max-w-[340px] h-auto mx-auto block select-none"
      >
        <defs>
          <marker
            id="axis-arrow"
            markerWidth="7"
            markerHeight="7"
            refX="5"
            refY="3.5"
            orient="auto"
          >
            <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#644A54" />
          </marker>
        </defs>

        {/* Grid lines */}
        {xTicks.map((x) => (
          <line
            key={`gx-${x}`}
            x1={toPxX(x)}
            y1={pad}
            x2={toPxX(x)}
            y2={pad + plotH}
            stroke="#F5DCE4"
            strokeWidth="1"
          />
        ))}
        {yTicks.map((y) => (
          <line
            key={`gy-${y}`}
            x1={pad}
            y1={toPxY(y)}
            x2={pad + plotW}
            y2={toPxY(y)}
            stroke="#F5DCE4"
            strokeWidth="1"
          />
        ))}

        {/* Coordinate Axes */}
        {axisYVisible && (
          <>
            <line
              x1={pad - 10}
              y1={originPxY}
              x2={pad + plotW + 14}
              y2={originPxY}
              stroke="#644A54"
              strokeWidth="1.5"
              markerEnd="url(#axis-arrow)"
            />
            <text
              x={pad + plotW + 18}
              y={originPxY + 4}
              fontSize="11"
              fontWeight="600"
              fill="#4A2E38"
            >
              x
            </text>
          </>
        )}
        {axisXVisible && (
          <>
            <line
              x1={originPxX}
              y1={pad + plotH + 10}
              x2={originPxX}
              y2={pad - 14}
              stroke="#644A54"
              strokeWidth="1.5"
              markerEnd="url(#axis-arrow)"
            />
            <text
              x={originPxX + 7}
              y={pad - 12}
              fontSize="11"
              fontWeight="600"
              fill="#4A2E38"
            >
              y
            </text>
          </>
        )}

        {/* Tick labels */}
        {xTicks.map((x) => {
          if (Math.abs(x) < 1e-6 && axisXVisible) return null;
          const labelY = axisYVisible ? originPxY + 14 : pad + plotH + 14;
          return (
            <text
              key={`tx-${x}`}
              x={toPxX(x)}
              y={labelY}
              textAnchor="middle"
              fontSize="9.5"
              fill="#6E525D"
            >
              {x}
            </text>
          );
        })}
        {yTicks.map((y) => {
          if (Math.abs(y) < 1e-6) return null;
          const labelX = axisXVisible ? originPxX - 7 : pad - 7;
          return (
            <text
              key={`ty-${y}`}
              x={labelX}
              y={toPxY(y) + 3}
              textAnchor="end"
              fontSize="9.5"
              fill="#6E525D"
            >
              {y}
            </text>
          );
        })}

        {/* Circle Diagram */}
        {spec.kind === 'circle' && (
          <>
            {spec.circles.map((c, idx) => (
              <g key={`c-${idx}`}>
                <circle
                  cx={toPxX(c.cx)}
                  cy={toPxY(c.cy)}
                  r={c.r * scaleX}
                  fill={c.primary ? 'rgba(190, 24, 93, 0.05)' : 'none'}
                  stroke={c.primary ? '#BE185D' : '#9D174D'}
                  strokeWidth={c.primary ? 2.2 : 1.7}
                  strokeDasharray={c.dashed ? '5 4' : undefined}
                />
                {c.label && (
                  <text
                    x={toPxX(c.cx + c.r * 0.72)}
                    y={toPxY(c.cy + c.r * 0.72) - 4}
                    fontSize="11"
                    fontWeight="600"
                    fill="#9D174D"
                  >
                    {c.label}
                  </text>
                )}
              </g>
            ))}

            {spec.segments?.map((seg, idx) => {
              const x1 = toPxX(seg.x1);
              const y1 = toPxY(seg.y1);
              const x2 = toPxX(seg.x2);
              const y2 = toPxY(seg.y2);
              return (
                <g key={`seg-${idx}`}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={seg.highlight ? '#9D174D' : '#644A54'}
                    strokeWidth={seg.highlight ? 3.2 : 1.6}
                    strokeDasharray={seg.dashed ? '5 4' : undefined}
                  />
                  {seg.rightAngleAt && (
                    <rect
                      x={toPxX(seg.rightAngleAt.x)}
                      y={toPxY(seg.rightAngleAt.y)}
                      width={10}
                      height={10}
                      fill="none"
                      stroke="#9D174D"
                      strokeWidth="1.4"
                    />
                  )}
                </g>
              );
            })}

            {spec.points?.map((pt, idx) => {
              const offset = getLabelOffset(pt.labelPos);
              const px = toPxX(pt.x);
              const py = toPxY(pt.y);
              return (
                <g key={`pt-${idx}`}>
                  <circle cx={px} cy={py} r="4" fill="#9D174D" stroke="#FFFFFF" strokeWidth="1.5" />
                  <text
                    x={px + offset.dx}
                    y={py + offset.dy}
                    textAnchor={offset.anchor}
                    fontSize="11"
                    fontWeight="600"
                    fill="#1F1218"
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}
          </>
        )}

        {/* Ellipse Diagram */}
        {spec.kind === 'ellipse' && (
          <>
            {spec.showAxesLines && (
              <>
                <line
                  x1={toPxX(spec.cx - spec.rx)}
                  y1={toPxY(spec.cy)}
                  x2={toPxX(spec.cx + spec.rx)}
                  y2={toPxY(spec.cy)}
                  stroke="#D89AB2"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                />
                <line
                  x1={toPxX(spec.cx)}
                  y1={toPxY(spec.cy - spec.ry)}
                  x2={toPxX(spec.cx)}
                  y2={toPxY(spec.cy + spec.ry)}
                  stroke="#D89AB2"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                />
              </>
            )}
            <ellipse
              cx={toPxX(spec.cx)}
              cy={toPxY(spec.cy)}
              rx={spec.rx * scaleX}
              ry={spec.ry * scaleY}
              fill="rgba(190, 24, 93, 0.05)"
              stroke="#BE185D"
              strokeWidth="2.2"
            />
            {spec.points.map((pt, idx) => {
              const offset = getLabelOffset(pt.labelPos);
              const px = toPxX(pt.x);
              const py = toPxY(pt.y);
              return (
                <g key={`ept-${idx}`}>
                  <circle cx={px} cy={py} r="4" fill="#9D174D" stroke="#FFFFFF" strokeWidth="1.5" />
                  <text
                    x={px + offset.dx}
                    y={py + offset.dy}
                    textAnchor={offset.anchor}
                    fontSize="11"
                    fontWeight="600"
                    fill="#1F1218"
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}
          </>
        )}

        {/* Limit Curve Diagram */}
        {spec.kind === 'limit_curve' && (
          <>
            {(() => {
              const samples = 140;
              const leftPts: string[] = [];
              const rightPts: string[] = [];
              for (let i = 0; i <= samples; i++) {
                const x = spec.xMin + (i / samples) * xSpan;
                const y = evalLimitCurve(spec.fnId, x);
                if (y === null || y < spec.yMin - 0.5 || y > spec.yMax + 0.5) continue;
                const ptStr = `${toPxX(x).toFixed(1)},${toPxY(y).toFixed(1)}`;
                if (x < spec.holeX - 0.025) leftPts.push(ptStr);
                else if (x > spec.holeX + 0.025) rightPts.push(ptStr);
              }
              return (
                <>
                  {leftPts.length > 1 && (
                    <polyline
                      fill="none"
                      stroke="#BE185D"
                      strokeWidth="2.3"
                      points={leftPts.join(' ')}
                    />
                  )}
                  {rightPts.length > 1 && (
                    <polyline
                      fill="none"
                      stroke="#BE185D"
                      strokeWidth="2.3"
                      points={rightPts.join(' ')}
                    />
                  )}
                  <line
                    x1={toPxX(spec.holeX)}
                    y1={toPxY(0)}
                    x2={toPxX(spec.holeX)}
                    y2={toPxY(spec.holeY)}
                    stroke="#9D174D"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx={toPxX(spec.holeX)}
                    cy={toPxY(spec.holeY)}
                    r="4.5"
                    fill="#FFFFFF"
                    stroke="#BE185D"
                    strokeWidth="2.2"
                  />
                </>
              );
            })()}
          </>
        )}
      </svg>
      <figcaption className="mt-2 text-center text-xs text-[#6E525D]">
        {spec.caption}
      </figcaption>
    </figure>
  );
};
