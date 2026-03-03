import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { COLORS, FONTS, FONT_SIZES, SPACING } from "../theme";
import type { AnimatedProps } from "../types";

interface ChatBubbleProps extends AnimatedProps {
  /** Message text */
  text: string;
  /** Role determines alignment and style */
  role?: "user" | "assistant";
  /** Border accent color override */
  accentColor?: string;
}

/**
 * Chat message bubble that slides in from the side.
 */
export const ChatBubble: React.FC<ChatBubbleProps> = ({
  text,
  role = "user",
  accentColor,
  enterFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isUser = role === "user";
  const borderColor = accentColor || (isUser ? COLORS.accent : COLORS.primary);

  const progress = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });

  const slideX = isUser ? -60 : 60;

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isUser ? "flex-start" : "flex-end",
        width: "100%",
        opacity: progress,
        transform: `translateX(${(1 - progress) * slideX}px)`,
      }}
    >
      <div
        style={{
          backgroundColor: COLORS.surface,
          border: `1px solid ${borderColor}`,
          borderRadius: 12,
          padding: "12px 20px",
          maxWidth: 600,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            width: 4,
            alignSelf: "stretch",
            backgroundColor: borderColor,
            borderRadius: 2,
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: FONTS.body,
            fontSize: FONT_SIZES.base,
            color: COLORS.text,
            lineHeight: 1.5,
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};
