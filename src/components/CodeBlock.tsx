import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLORS, FONTS, FONT_SIZES, SPACING } from "../theme";
import { useBounce } from "../hooks/useBounce";
import type { AnimatedProps, HighlightRange } from "../types";

interface CodeBlockProps extends AnimatedProps {
  /** Code string to display */
  code: string;
  /** Programming language label */
  language?: string;
  /** Lines to highlight (1-indexed) */
  highlights?: HighlightRange;
  /** Reveal lines one-by-one starting at enterFrame */
  lineByLine?: boolean;
  /** Frames between each line reveal */
  lineInterval?: number;
  /** Max width */
  width?: number | string;
}

// Simple syntax color mapping (tokens matched by regex)
const TOKEN_COLORS: Record<string, string> = {
  keyword: "#ff79c6",
  string: "#f1fa8c",
  comment: "#6272a4",
  number: "#bd93f9",
  function: "#50fa7b",
  operator: "#ff79c6",
  property: "#8be9fd",
  punctuation: COLORS.textDim,
};

function tokenize(line: string): { text: string; color: string }[] {
  const tokens: { text: string; color: string }[] = [];
  const patterns: [RegExp, string][] = [
    [/^(#.*|\/\/.*)/, "comment"],
    [/^(["'`].*?["'`])/, "string"],
    [/^(true|false|null|undefined|none|None|True|False)\b/, "number"],
    [/^(import|from|export|default|const|let|var|function|return|if|else|for|while|class|def|self|set|echo|exit|npm|run|yield|async|await|type|interface|extends|implements)\b/, "keyword"],
    [/^(\d+\.?\d*)/, "number"],
    [/^([a-zA-Z_]\w*(?=\s*[:(]))/, "function"],
    [/^(=>|->|===|!==|==|!=|>=|<=|&&|\|\||[+\-*/%=<>!&|^~])/, "operator"],
    [/^([{}[\]();:,.<>?/\\@])/, "punctuation"],
    [/^([a-zA-Z_][\w-]*)/, "property"],
    [/^(\s+)/, "whitespace"],
    [/^(.)/, "default"],
  ];

  let remaining = line;
  while (remaining.length > 0) {
    let matched = false;
    for (const [pattern, type] of patterns) {
      const match = remaining.match(pattern);
      if (match) {
        const color =
          type === "whitespace" || type === "default"
            ? COLORS.text
            : TOKEN_COLORS[type] || COLORS.text;
        tokens.push({ text: match[0], color });
        remaining = remaining.slice(match[0].length);
        matched = true;
        break;
      }
    }
    if (!matched) {
      tokens.push({ text: remaining[0], color: COLORS.text });
      remaining = remaining.slice(1);
    }
  }
  return tokens;
}

/**
 * Syntax-highlighted code block with optional line-by-line reveal.
 */
export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language,
  highlights,
  lineByLine = false,
  lineInterval = 4,
  width,
  enterFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { opacity, y } = useBounce(enterFrame);
  const lines = code.trimEnd().split("\n");

  return (
    <div
      style={{
        backgroundColor: "#0d1117",
        borderRadius: 12,
        border: `1px solid ${COLORS.border}`,
        overflow: "hidden",
        opacity,
        transform: `translateY(${y}px)`,
        width: width || "auto",
        maxWidth: 900,
      }}
    >
      {/* Header bar */}
      {language && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "10px 16px",
            borderBottom: `1px solid ${COLORS.border}`,
            backgroundColor: COLORS.surface,
          }}
        >
          <div style={{ display: "flex", gap: 6 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#ff5f57" }} />
            <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#febc2e" }} />
            <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#28c840" }} />
          </div>
          <span
            style={{
              marginLeft: "auto",
              fontSize: FONT_SIZES.xs,
              color: COLORS.textMuted,
              fontFamily: FONTS.code,
            }}
          >
            {language}
          </span>
        </div>
      )}

      {/* Code lines */}
      <div style={{ padding: "16px 20px", fontFamily: FONTS.code, fontSize: FONT_SIZES.sm }}>
        {lines.map((line, i) => {
          const lineNum = i + 1;
          const isHighlighted = highlights?.lines.includes(lineNum);

          // Line-by-line reveal
          let lineOpacity = 1;
          if (lineByLine) {
            const lineEnterFrame = enterFrame + 15 + i * lineInterval;
            lineOpacity = interpolate(
              frame,
              [lineEnterFrame, lineEnterFrame + 8],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
          }

          const tokens = tokenize(line);

          return (
            <div
              key={i}
              style={{
                display: "flex",
                opacity: lineOpacity,
                backgroundColor: isHighlighted
                  ? (highlights?.color || "rgba(255, 107, 157, 0.1)")
                  : "transparent",
                borderLeft: isHighlighted ? `3px solid ${COLORS.primary}` : "3px solid transparent",
                padding: "2px 8px",
                marginLeft: -8,
                lineHeight: 1.6,
              }}
            >
              <span
                style={{
                  color: COLORS.textMuted,
                  width: 36,
                  textAlign: "right",
                  marginRight: 16,
                  userSelect: "none",
                  flexShrink: 0,
                }}
              >
                {lineNum}
              </span>
              <span style={{ whiteSpace: "pre" }}>
                {tokens.map((token, j) => (
                  <span key={j} style={{ color: token.color }}>
                    {token.text}
                  </span>
                ))}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
