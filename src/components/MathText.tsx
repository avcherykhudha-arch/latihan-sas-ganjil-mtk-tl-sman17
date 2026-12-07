import katex from 'katex';
import React from 'react';

interface MathTextProps {
  text: string;
  className?: string;
}

type Segment =
  | { type: 'text'; value: string }
  | { type: 'bold'; value: string }
  | { type: 'inline-math'; value: string }
  | { type: 'display-math'; value: string };

function tokenizeText(input: string): Segment[] {
  const segments: Segment[] = [];
  const regex = /(\$\$[\s\S]*?\$\$|\$[^$]+\$|\*\*[^*]+\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: 'text', value: input.slice(lastIndex, match.index) });
    }
    const token = match[0];
    if (token.startsWith('$$') && token.endsWith('$$')) {
      segments.push({ type: 'display-math', value: token.slice(2, -2) });
    } else if (token.startsWith('$') && token.endsWith('$')) {
      segments.push({ type: 'inline-math', value: token.slice(1, -1) });
    } else if (token.startsWith('**') && token.endsWith('**')) {
      segments.push({ type: 'bold', value: token.slice(2, -2) });
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < input.length) {
    segments.push({ type: 'text', value: input.slice(lastIndex) });
  }

  return segments;
}

function renderKatexHtml(latex: string, displayMode: boolean): string {
  return katex.renderToString(latex, {
    displayMode,
    throwOnError: false,
    strict: false,
  });
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const segments = React.useMemo(() => tokenizeText(text), [text]);

  return (
    <span className={`break-words ${className}`}>
      {segments.map((seg, idx) => {
        if (seg.type === 'text') {
          return <React.Fragment key={idx}>{seg.value}</React.Fragment>;
        }
        if (seg.type === 'bold') {
          return (
            <strong key={idx} className="font-semibold text-[#1F1218]">
              {seg.value}
            </strong>
          );
        }
        if (seg.type === 'inline-math') {
          const html = renderKatexHtml(seg.value, false);
          return (
            <span
              key={idx}
              className="inline-block max-w-full overflow-x-auto align-middle"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        const html = renderKatexHtml(seg.value, true);
        return (
          <span
            key={idx}
            className="block w-full overflow-x-auto my-2"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </span>
  );
};

interface MathFormulaProps {
  formula: string;
  className?: string;
}

export const MathFormula: React.FC<MathFormulaProps> = ({ formula, className = '' }) => {
  const html = React.useMemo(() => renderKatexHtml(formula, true), [formula]);
  return (
    <div
      className={`w-full overflow-x-auto py-1 text-[#1F1218] ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
