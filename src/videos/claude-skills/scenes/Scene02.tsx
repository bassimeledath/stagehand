import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { Scene, Grid, Card, Badge } from "../../../components";
import { COLORS, FONTS, FONT_SIZES, VIDEO } from "../../../theme";

const FPS = VIDEO.FPS;

const LESSONS = [
  { num: 1, name: "Progressive Disclosure", color: COLORS.accent, icon: "🏔️" },
  { num: 2, name: "Description Engineering", color: COLORS.primary, icon: "📡" },
  { num: 3, name: "Problem vs Tool", color: COLORS.highlight, icon: "🔀" },
  { num: 4, name: "Iterate Before Extract", color: COLORS.accent, icon: "🔄" },
  { num: 5, name: "Validate with Code", color: COLORS.success, icon: "🛡️" },
  { num: 6, name: "Budget Context", color: COLORS.negative, icon: "📊" },
];

/**
 * Scene 02: Roadmap — All 6 Lessons
 * 2×3 grid overview with stagger-in animation.
 * Duration: ~12s = 720 frames
 */
export const Scene02: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headingProgress = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });

  // Exit fade
  const exitFrame = FPS * 10;
  const exitProgress = frame > exitFrame
    ? spring({ frame: frame - exitFrame, fps, config: { damping: 12, mass: 0.5, stiffness: 80 } })
    : 0;

  return (
    <AbsoluteFill>
      <Scene>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 48,
            width: "100%",
            opacity: 1 - exitProgress,
            transform: `translateY(${exitProgress * 30}px)`,
          }}
        >
          {/* Heading */}
          <h2
            style={{
              fontSize: FONT_SIZES["2xl"],
              fontWeight: 700,
              color: COLORS.text,
              fontFamily: FONTS.heading,
              opacity: headingProgress,
              transform: `translateY(${(1 - headingProgress) * 30}px)`,
              margin: 0,
            }}
          >
            Here's What We'll Cover
          </h2>

          {/* 2x3 Grid of lesson cards */}
          <Grid cols={3} gap={24} enterFrame={20} staggerInterval={10}>
            {LESSONS.map((lesson) => (
              <Card key={lesson.num} accent={lesson.color} padding={24}>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                    alignItems: "flex-start",
                    minHeight: 120,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span
                      style={{
                        backgroundColor: lesson.color,
                        color: COLORS.bg,
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: FONT_SIZES.xl,
                        fontWeight: 800,
                        fontFamily: FONTS.heading,
                      }}
                    >
                      {lesson.num}
                    </span>
                    <span style={{ fontSize: 28 }}>{lesson.icon}</span>
                  </div>
                  <span
                    style={{
                      fontSize: FONT_SIZES.lg,
                      fontWeight: 600,
                      color: COLORS.text,
                      fontFamily: FONTS.body,
                    }}
                  >
                    {lesson.name}
                  </span>
                </div>
              </Card>
            ))}
          </Grid>
        </div>
      </Scene>
    </AbsoluteFill>
  );
};
