import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS } from "../theme";
import type { AnimatedProps, ArrowPoint } from "../types";

interface ArrowProps extends AnimatedProps {
  from: ArrowPoint;
  to: ArrowPoint;
  /** Stroke color */
  color?: string;
  /** Stroke width */
  strokeWidth?: number;
  /** Whether to draw a curved arrow */
  curved?: boolean;
  /** Show arrowhead */
  showHead?: boolean;
}

/**
 * SVG arrow with animated stroke-dashoffset draw-on effect.
 */
export const Arrow: React.FC<ArrowProps> = ({
  from,
  to,
  color = COLORS.highlight,
  strokeWidth = 2.5,
  curved = false,
  showHead = true,
  enterFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 20, mass: 0.8, stiffness: 60 },
  });

  // Calculate path
  const dx = to.x - from.x;
  const dy = to.y - from.y;

  let d: string;
  if (curved) {
    const cx = from.x + dx * 0.5;
    const cy = from.y + dy * 0.5 - Math.abs(dx) * 0.3;
    d = `M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`;
  } else {
    d = `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
  }

  // Calculate path length for dash animation
  const pathLength = Math.sqrt(dx * dx + dy * dy) * (curved ? 1.3 : 1);

  // Arrow head angle
  const angle = Math.atan2(dy, dx);
  const headSize = 12;

  // Compute SVG bounds with padding
  const minX = Math.min(from.x, to.x) - 30;
  const minY = Math.min(from.y, to.y) - 60;
  const w = Math.abs(dx) + 60;
  const h = Math.abs(dy) + 120;

  return (
    <svg
      width={w}
      height={h}
      viewBox={`${minX} ${minY} ${w} ${h}`}
      style={{ position: "absolute", top: 0, left: 0, overflow: "visible", pointerEvents: "none" }}
    >
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={pathLength * (1 - progress)}
      />
      {showHead && (
        <polygon
          points={`
            ${to.x},${to.y}
            ${to.x - headSize * Math.cos(angle - 0.4)},${to.y - headSize * Math.sin(angle - 0.4)}
            ${to.x - headSize * Math.cos(angle + 0.4)},${to.y - headSize * Math.sin(angle + 0.4)}
          `}
          fill={color}
          opacity={progress}
        />
      )}
    </svg>
  );
};
