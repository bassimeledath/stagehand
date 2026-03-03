import React from "react";
import { COLORS, FONTS, FONT_SIZES } from "../theme";
import { usePop } from "../hooks/usePop";
import type { AnimatedProps } from "../types";

interface NodeProps extends AnimatedProps {
  /** Label text */
  label: string;
  /** Background color */
  color?: string;
  /** Text color override */
  textColor?: string;
  /** Size variant */
  size?: "sm" | "md" | "lg";
}

const SIZE_MAP = {
  sm: { px: 12, py: 4, fontSize: FONT_SIZES.xs },
  md: { px: 16, py: 6, fontSize: FONT_SIZES.sm },
  lg: { px: 24, py: 10, fontSize: FONT_SIZES.base },
};

/**
 * Labeled pill/badge that auto-sizes to content with pop entrance.
 */
export const Node: React.FC<NodeProps> = ({
  label,
  color = COLORS.primary,
  textColor = COLORS.bg,
  size = "md",
  enterFrame = 0,
}) => {
  const { scale, opacity } = usePop(enterFrame);
  const s = SIZE_MAP[size];

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: color,
        color: textColor,
        fontFamily: FONTS.body,
        fontSize: s.fontSize,
        fontWeight: 600,
        paddingLeft: s.px,
        paddingRight: s.px,
        paddingTop: s.py,
        paddingBottom: s.py,
        borderRadius: 999,
        opacity,
        transform: `scale(${scale})`,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </div>
  );
};
