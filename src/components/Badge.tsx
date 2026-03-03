import React from "react";
import { COLORS, FONTS, FONT_SIZES } from "../theme";
import { usePop } from "../hooks/usePop";
import type { AnimatedProps, BadgeVariant } from "../types";

interface BadgeProps extends AnimatedProps {
  text: string;
  variant?: BadgeVariant;
  /** Custom background color (overrides variant) */
  bgColor?: string;
}

const VARIANT_STYLES: Record<BadgeVariant, { bg: string; text: string }> = {
  default: { bg: COLORS.surface, text: COLORS.text },
  success: { bg: "rgba(102, 255, 102, 0.15)", text: COLORS.success },
  warning: { bg: "rgba(255, 215, 0, 0.15)", text: COLORS.highlight },
  danger: { bg: "rgba(255, 68, 68, 0.15)", text: COLORS.negative },
  info: { bg: "rgba(100, 255, 218, 0.15)", text: COLORS.accent },
  accent: { bg: "rgba(255, 107, 157, 0.15)", text: COLORS.primary },
};

/**
 * Small inline label with pop-in animation.
 */
export const Badge: React.FC<BadgeProps> = ({
  text,
  variant = "default",
  bgColor,
  enterFrame = 0,
}) => {
  const { scale, opacity } = usePop(enterFrame);
  const style = VARIANT_STYLES[variant];

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        backgroundColor: bgColor || style.bg,
        color: style.text,
        fontFamily: FONTS.code,
        fontSize: FONT_SIZES.xs,
        fontWeight: 600,
        padding: "4px 12px",
        borderRadius: 6,
        border: `1px solid ${style.text}33`,
        opacity,
        transform: `scale(${scale})`,
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </span>
  );
};
