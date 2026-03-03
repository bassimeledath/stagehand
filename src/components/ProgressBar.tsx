import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { COLORS, FONTS, FONT_SIZES } from "../theme";
import type { AnimatedProps } from "../types";

interface ProgressBarProps extends AnimatedProps {
  /** Target fill percentage (0-1) */
  progress: number;
  /** Optional label shown above the bar */
  label?: string;
  /** Fill color */
  color?: string;
  /** Bar width */
  width?: number | string;
  /** Bar height */
  height?: number;
  /** If provided, animate from startProgress to progress between enterFrame and fillEndFrame */
  startProgress?: number;
  /** Frame at which the fill completes */
  fillEndFrame?: number;
}

/**
 * Animated fill bar with optional label.
 */
export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress: targetProgress,
  label,
  color = COLORS.primary,
  width = "100%",
  height = 32,
  startProgress = 0,
  fillEndFrame,
  enterFrame = 0,
}) => {
  const frame = useCurrentFrame();

  const endFrame = fillEndFrame ?? enterFrame + 60;
  const fillProgress = interpolate(
    frame,
    [enterFrame, endFrame],
    [startProgress, targetProgress],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const barOpacity = interpolate(frame, [enterFrame - 5, enterFrame + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const percentage = Math.round(fillProgress * 100);

  return (
    <div style={{ width, opacity: barOpacity }}>
      {label && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 8,
            fontFamily: FONTS.body,
            fontSize: FONT_SIZES.sm,
          }}
        >
          <span style={{ color: COLORS.text }}>{label}</span>
          <span style={{ color, fontWeight: 700 }}>{percentage}% used</span>
        </div>
      )}
      <div
        style={{
          width: "100%",
          height,
          backgroundColor: COLORS.surface,
          borderRadius: height / 2,
          border: `1px solid ${COLORS.border}`,
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            width: `${fillProgress * 100}%`,
            height: "100%",
            backgroundColor: color,
            borderRadius: height / 2,
            transition: "none",
          }}
        />
      </div>
    </div>
  );
};
