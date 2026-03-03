import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { Scene, TitleCard, FileTree, ProgressBar, Comparison } from "../../../components";
import { COLORS, FONTS, FONT_SIZES, VIDEO } from "../../../theme";

const FPS = VIDEO.FPS;

const SEGMENTS = [
  { label: "Skill\nContent", color: COLORS.primary, pct: 0.25 },
  { label: "Conversation", color: COLORS.accent, pct: 0.35 },
  { label: "Tool\nResults", color: COLORS.highlight, pct: 0.25 },
  { label: "Free", color: COLORS.success, pct: 0.15 },
];

const BEFORE_TREE = [
  { name: "my-skill/", indent: 0, icon: "folder" as const, highlight: true },
  { name: "SKILL.md     8,200 words", indent: 1, icon: "markdown" as const, highlight: true },
  { name: "(everything inline)", indent: 2, icon: "file" as const },
];

const AFTER_TREE = [
  { name: "my-skill/", indent: 0, icon: "folder" as const, highlight: true },
  { name: "SKILL.md     1,800 words", indent: 1, icon: "markdown" as const, highlight: true },
  { name: "references/", indent: 1, icon: "folder" as const, highlight: true },
  { name: "api-ref.md", indent: 2, icon: "file" as const },
  { name: "examples.md", indent: 2, icon: "file" as const },
  { name: "patterns.md", indent: 2, icon: "file" as const },
];

/**
 * Scene 08: #6 — Budget Your Context Window
 * Title → context window bar → before/after file tree → progress bar animation → takeaway
 * Duration: ~30s = 1800 frames
 */
export const Scene08: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Part 1: Title card */}
      <Sequence from={0} durationInFrames={FPS * 4}>
        <Scene>
          <TitleCard
            number={6}
            title="Budget Your Context Window"
            accentColor={COLORS.negative}
            enterFrame={0}
            exitFrame={FPS * 3}
          />
        </Scene>
      </Sequence>

      {/* Part 2: Context window bar concept */}
      <Sequence from={FPS * 4} durationInFrames={FPS * 10}>
        <ContextBarConcept />
      </Sequence>

      {/* Part 3: Before/After + Progress animation */}
      <Sequence from={FPS * 14} durationInFrames={FPS * 12}>
        <BeforeAfterSection />
      </Sequence>

      {/* Part 4: Takeaway */}
      <Sequence from={FPS * 26} durationInFrames={FPS * 4}>
        <Scene>
          <TakeawaySection />
        </Scene>
      </Sequence>
    </AbsoluteFill>
  );
};

const ContextBarConcept: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Scene>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 40,
          alignItems: "center",
          width: "100%",
          maxWidth: 1200,
        }}
      >
        <div
          style={{
            fontSize: FONT_SIZES.lg,
            color: COLORS.negative,
            fontWeight: 700,
            fontFamily: FONTS.heading,
          }}
        >
          #6 — Context Window Budget
        </div>

        {/* Segmented bar */}
        <div
          style={{
            display: "flex",
            width: "100%",
            height: 64,
            borderRadius: 12,
            overflow: "hidden",
            border: `1px solid ${COLORS.border}`,
          }}
        >
          {SEGMENTS.map((seg, i) => {
            const segProgress = spring({
              frame: frame - 20 - i * 15,
              fps,
              config: { damping: 12, mass: 0.5, stiffness: 100 },
            });

            return (
              <div
                key={i}
                style={{
                  flex: seg.pct,
                  backgroundColor: `${seg.color}30`,
                  borderRight:
                    i < SEGMENTS.length - 1
                      ? `1px solid ${COLORS.border}`
                      : "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: segProgress,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.body,
                    fontSize: FONT_SIZES.sm,
                    fontWeight: 600,
                    color: seg.color,
                    textAlign: "center",
                    whiteSpace: "pre-line",
                    lineHeight: 1.3,
                  }}
                >
                  {seg.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Warnings */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>
          <WarningText
            text="Keep SKILL.md under 5,000 words"
            color={COLORS.highlight}
            delay={80}
          />
          <WarningText
            text="20+ active skills = performance degrades"
            color={COLORS.negative}
            delay={100}
          />
        </div>
      </div>
    </Scene>
  );
};

const WarningText: React.FC<{ text: string; color: string; delay: number }> = ({
  text,
  color,
  delay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });

  return (
    <div
      style={{
        fontSize: FONT_SIZES.lg,
        fontWeight: 700,
        color,
        fontFamily: FONTS.heading,
        opacity: progress,
        transform: `translateY(${(1 - progress) * 15}px)`,
      }}
    >
      {text}
    </div>
  );
};

const BeforeAfterSection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Progress bar transitions from 85% (red) to 35% (green)
  const transitionFrame = FPS * 6; // halfway through the section
  const barProgress = interpolate(
    frame,
    [0, transitionFrame - 30, transitionFrame, transitionFrame + 60],
    [0, 0.85, 0.85, 0.35],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const barColor =
    barProgress > 0.5 ? COLORS.negative : COLORS.success;

  return (
    <Scene>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 36,
          width: "100%",
          maxWidth: 1400,
        }}
      >
        {/* Before/After file trees */}
        <div style={{ display: "flex", gap: 40 }}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
            <div
              style={{
                fontSize: FONT_SIZES.lg,
                fontWeight: 700,
                color: COLORS.negative,
                fontFamily: FONTS.heading,
              }}
            >
              BEFORE
            </div>
            <FileTree entries={BEFORE_TREE} enterFrame={10} staggerInterval={8} />
          </div>

          {/* Arrow */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: FONT_SIZES["2xl"],
              color: COLORS.highlight,
              opacity: spring({
                frame: frame - 50,
                fps,
                config: { damping: 12, mass: 0.5, stiffness: 100 },
              }),
            }}
          >
            →
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
            <div
              style={{
                fontSize: FONT_SIZES.lg,
                fontWeight: 700,
                color: COLORS.success,
                fontFamily: FONTS.heading,
              }}
            >
              AFTER
            </div>
            <FileTree entries={AFTER_TREE} enterFrame={60} staggerInterval={6} />
          </div>
        </div>

        {/* Animated progress bar */}
        <ProgressBar
          progress={barProgress}
          label="Context Usage"
          color={barColor}
          enterFrame={FPS * 3}
          startProgress={0}
          fillEndFrame={FPS * 3 + 60}
          width="100%"
          height={28}
        />
      </div>
    </Scene>
  );
};

const TakeawaySection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });

  return (
    <div
      style={{
        fontSize: FONT_SIZES.xl,
        color: COLORS.highlight,
        fontWeight: 700,
        fontFamily: FONTS.heading,
        textAlign: "center",
        opacity: progress,
        transform: `translateY(${(1 - progress) * 20}px)`,
      }}
    >
      Move docs to references/ — load only what's needed
    </div>
  );
};
