import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS, FONTS, FONT_SIZES } from "../theme";
import type { AnimatedProps } from "../types";

interface TitleCardProps extends AnimatedProps {
  /** Lesson number (shown as badge) */
  number?: number;
  /** Main title text */
  title: string;
  /** Optional subtitle */
  subtitle?: string;
  /** Accent color for the underline */
  accentColor?: string;
}

/**
 * Animated title slide with optional number badge and signature underline.
 * Bounces in, holds, then fades out.
 */
export const TitleCard: React.FC<TitleCardProps> = ({
  number,
  title,
  subtitle,
  accentColor = COLORS.primary,
  enterFrame = 0,
  exitFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const enterProgress = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });

  // Exit fade
  let exitOpacity = 1;
  let exitY = 0;
  if (exitFrame !== undefined && frame >= exitFrame) {
    const exitProgress = spring({
      frame: frame - exitFrame,
      fps,
      config: { damping: 12, mass: 0.5, stiffness: 80 },
    });
    exitOpacity = 1 - exitProgress;
    exitY = exitProgress * 30;
  }

  // Underline grows after title lands
  const underlineProgress = spring({
    frame: frame - enterFrame - 10,
    fps,
    config: { damping: 15, mass: 0.3, stiffness: 120 },
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 20,
        opacity: enterProgress * exitOpacity,
        transform: `translateY(${(1 - enterProgress) * 40 + exitY}px)`,
      }}
    >
      {number !== undefined && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: FONT_SIZES.lg,
            color: accentColor,
            fontFamily: FONTS.heading,
            fontWeight: 600,
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          <span
            style={{
              backgroundColor: accentColor,
              color: COLORS.bg,
              width: 44,
              height: 44,
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: FONT_SIZES.xl,
              fontWeight: 800,
            }}
          >
            {number}
          </span>
        </div>
      )}

      <h1
        style={{
          fontSize: number ? FONT_SIZES["3xl"] : FONT_SIZES["4xl"],
          fontWeight: 800,
          color: COLORS.text,
          fontFamily: FONTS.heading,
          textAlign: "center",
          lineHeight: 1.2,
          margin: 0,
          maxWidth: 1400,
        }}
      >
        {title}
      </h1>

      {/* Signature underline */}
      <div
        style={{
          width: 200 * underlineProgress,
          height: 4,
          borderRadius: 2,
          backgroundColor: accentColor,
          marginTop: 4,
        }}
      />

      {subtitle && (
        <p
          style={{
            fontSize: FONT_SIZES.lg,
            color: COLORS.textDim,
            fontFamily: FONTS.body,
            textAlign: "center",
            margin: 0,
            marginTop: 8,
            maxWidth: 1000,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
