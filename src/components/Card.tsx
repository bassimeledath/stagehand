import React from "react";
import { useBounce } from "../hooks/useBounce";
import { useDrop } from "../hooks/useDrop";
import { COLORS, SPACING } from "../theme";
import type { AnimatedProps } from "../types";

interface CardProps extends AnimatedProps {
  children: React.ReactNode;
  /** Accent border color on the left side */
  accent?: string;
  /** Card width (auto if not specified) */
  width?: number | string;
  /** Padding override */
  padding?: number;
}

/**
 * Rounded surface container with optional accent border and bounce entrance.
 */
export const Card: React.FC<CardProps> = ({
  children,
  accent,
  width,
  padding = SPACING.lg,
  enterFrame = 0,
  exitFrame,
}) => {
  const { opacity: enterOpacity, y: enterY } = useBounce(enterFrame);
  const { opacity: exitOpacity, y: exitY } = exitFrame
    ? useDrop(exitFrame)
    : { opacity: 1, y: 0 };

  return (
    <div
      style={{
        backgroundColor: COLORS.surface,
        borderRadius: 16,
        border: `1px solid ${COLORS.border}`,
        borderLeft: accent ? `4px solid ${accent}` : `1px solid ${COLORS.border}`,
        padding,
        width,
        opacity: enterOpacity * exitOpacity,
        transform: `translateY(${enterY + exitY}px)`,
        display: "flex",
        flexDirection: "column",
        gap: SPACING.sm,
      }}
    >
      {children}
    </div>
  );
};
