import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { Scene, TitleCard, Card, CodeBlock, FileTree, Badge } from "../../../components";
import { COLORS, FONTS, FONT_SIZES, VIDEO } from "../../../theme";

const FPS = VIDEO.FPS;

const LAYERS = [
  {
    label: "YAML Frontmatter",
    description: "Always in system prompt",
    cost: "~50 tokens",
    color: COLORS.primary,
    costColor: COLORS.success,
  },
  {
    label: "SKILL.md Body",
    description: "Loaded on trigger",
    cost: "~2K tokens",
    color: COLORS.accent,
    costColor: COLORS.highlight,
  },
  {
    label: "references/",
    description: "Discovered as needed",
    cost: "~10K+ tokens",
    color: COLORS.surface,
    costColor: COLORS.negative,
  },
];

const YAML_CODE = `---
name: sprint-planner
description: >
  Plan and organize sprints.
  Use when user asks to plan
  work or create tickets.
---`;

const FILE_TREE_ENTRIES = [
  { name: "sprint-planner/", indent: 0, icon: "folder" as const, highlight: true },
  { name: "SKILL.md          ~50 tokens", indent: 1, icon: "markdown" as const },
  { name: "references/", indent: 1, icon: "folder" as const, highlight: true },
  { name: "api-ref.md      ~3K tokens", indent: 2, icon: "file" as const },
  { name: "examples.md     ~4K tokens", indent: 2, icon: "file" as const },
];

/**
 * Scene 03: #1 — Use Progressive Disclosure
 * Title card → 3-layer iceberg concept → concrete YAML + file tree example → takeaway
 * Duration: ~30s = 1800 frames
 */
export const Scene03: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      {/* Part 1: Title card */}
      <Sequence from={0} durationInFrames={FPS * 4}>
        <Scene>
          <TitleCard
            number={1}
            title="Use Progressive Disclosure"
            accentColor={COLORS.accent}
            enterFrame={0}
            exitFrame={FPS * 3}
          />
        </Scene>
      </Sequence>

      {/* Part 2: Concept — 3-layer diagram */}
      <Sequence from={FPS * 4} durationInFrames={FPS * 10}>
        <ConceptDiagram />
      </Sequence>

      {/* Part 3: Concrete Example — YAML + File Tree */}
      <Sequence from={FPS * 14} durationInFrames={FPS * 12}>
        <ConcreteExample />
      </Sequence>

      {/* Part 4: Takeaway */}
      <Sequence from={FPS * 26} durationInFrames={FPS * 4}>
        <Scene>
          <Takeaway />
        </Scene>
      </Sequence>
    </AbsoluteFill>
  );
};

const ConceptDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Scene>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
          width: "100%",
          maxWidth: 1200,
        }}
      >
        {/* Small title reference */}
        <div
          style={{
            fontSize: FONT_SIZES.lg,
            color: COLORS.accent,
            fontWeight: 700,
            fontFamily: FONTS.heading,
            marginBottom: 16,
          }}
        >
          #1 — Progressive Disclosure
        </div>

        {/* Iceberg layers */}
        {LAYERS.map((layer, i) => {
          const enterProgress = spring({
            frame: frame - i * 20,
            fps,
            config: { damping: 12, mass: 0.5, stiffness: 100 },
          });

          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                backgroundColor: `${layer.color}20`,
                border: `1px solid ${layer.color}40`,
                borderRadius: 12,
                padding: "16px 24px",
                opacity: enterProgress,
                transform: `translateY(${(1 - enterProgress) * 30}px)`,
              }}
            >
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: FONT_SIZES.lg,
                    fontWeight: 700,
                    color: COLORS.text,
                    fontFamily: FONTS.heading,
                  }}
                >
                  {layer.label}
                </div>
                <div
                  style={{
                    fontSize: FONT_SIZES.sm,
                    color: COLORS.textDim,
                    fontFamily: FONTS.body,
                    marginTop: 4,
                  }}
                >
                  {layer.description}
                </div>
              </div>
              <span
                style={{
                  fontFamily: FONTS.code,
                  fontSize: FONT_SIZES.sm,
                  color: layer.costColor,
                  fontWeight: 600,
                }}
              >
                {layer.cost}
              </span>
            </div>
          );
        })}
      </div>
    </Scene>
  );
};

const ConcreteExample: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const labelProgress = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });

  return (
    <Scene>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 32,
          width: "100%",
          maxWidth: 1400,
        }}
      >
        {/* Section label */}
        <div
          style={{
            fontSize: FONT_SIZES.xl,
            color: COLORS.accent,
            fontWeight: 700,
            fontFamily: FONTS.heading,
            opacity: labelProgress,
            transform: `translateY(${(1 - labelProgress) * 20}px)`,
          }}
        >
          Example: sprint-planner skill
        </div>

        {/* Two-column: YAML code + File Tree */}
        <div style={{ display: "flex", gap: 40, alignItems: "flex-start" }}>
          <div style={{ flex: 1 }}>
            <CodeBlock
              code={YAML_CODE}
              language="yaml"
              enterFrame={15}
              lineByLine
              lineInterval={5}
            />
          </div>
          <div style={{ flex: 1 }}>
            <FileTree
              entries={FILE_TREE_ENTRIES}
              title="File Structure"
              enterFrame={40}
              staggerInterval={8}
            />
          </div>
        </div>
      </div>
    </Scene>
  );
};

const Takeaway: React.FC = () => {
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
        maxWidth: 1000,
        lineHeight: 1.4,
      }}
    >
      Frontmatter costs ~50 tokens. References load only when needed.
    </div>
  );
};
