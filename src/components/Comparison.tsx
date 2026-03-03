import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { COLORS, FONTS, FONT_SIZES, SPACING } from "../theme";
import type { AnimatedProps } from "../types";

interface ComparisonProps extends AnimatedProps {
  /** Left side content */
  left: React.ReactNode;
  /** Right side content */
  right: React.ReactNode;
  /** Left column label */
  leftLabel?: string;
  /** Right column label */
  rightLabel?: string;
  /** Left variant (default "bad") */
  leftVariant?: "bad" | "good" | "neutral";
  /** Right variant (default "good") */
  rightVariant?: "bad" | "good" | "neutral";
  /** Gap between columns */
  gap?: number;
}

const VARIANT_COLORS = {
  bad: COLORS.negative,
  good: COLORS.success,
  neutral: COLORS.textDim,
};

/**
 * Side-by-side comparison layout with BAD/GOOD styling.
 */
export const Comparison: React.FC<ComparisonProps> = ({
  left,
  right,
  leftLabel = "BAD",
  rightLabel = "GOOD",
  leftVariant = "bad",
  rightVariant = "good",
  gap = 40,
  enterFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftProgress = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });

  const rightProgress = spring({
    frame: frame - enterFrame - 15,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });

  return (
    <div
      style={{
        display: "flex",
        gap,
        alignItems: "flex-start",
        width: "100%",
      }}
    >
      {/* Left side */}
      <div
        style={{
          flex: 1,
          opacity: leftProgress,
          transform: `translateY(${(1 - leftProgress) * 30}px)`,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.code,
              fontSize: FONT_SIZES.lg,
              fontWeight: 700,
              color: VARIANT_COLORS[leftVariant],
            }}
          >
            {leftLabel}
          </span>
          {leftVariant === "bad" && (
            <span style={{ fontSize: 28, color: COLORS.negative }}>✗</span>
          )}
          {leftVariant === "good" && (
            <span style={{ fontSize: 28, color: COLORS.success }}>✓</span>
          )}
        </div>
        <div
          style={{
            borderLeft: `3px solid ${VARIANT_COLORS[leftVariant]}`,
            paddingLeft: 16,
          }}
        >
          {left}
        </div>
      </div>

      {/* Divider */}
      <div
        style={{
          width: 1,
          alignSelf: "stretch",
          background: `linear-gradient(to bottom, transparent, ${COLORS.border}, transparent)`,
        }}
      />

      {/* Right side */}
      <div
        style={{
          flex: 1,
          opacity: rightProgress,
          transform: `translateY(${(1 - rightProgress) * 30}px)`,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.code,
              fontSize: FONT_SIZES.lg,
              fontWeight: 700,
              color: VARIANT_COLORS[rightVariant],
            }}
          >
            {rightLabel}
          </span>
          {rightVariant === "good" && (
            <span style={{ fontSize: 28, color: COLORS.success }}>✓</span>
          )}
          {rightVariant === "bad" && (
            <span style={{ fontSize: 28, color: COLORS.negative }}>✗</span>
          )}
        </div>
        <div
          style={{
            borderLeft: `3px solid ${VARIANT_COLORS[rightVariant]}`,
            paddingLeft: 16,
          }}
        >
          {right}
        </div>
      </div>
    </div>
  );
};
