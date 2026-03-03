import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from "remotion";
import { Scene, TitleCard, Node, FileTree, CodeBlock, Comparison } from "../../../components";
import { COLORS, FONTS, FONT_SIZES, VIDEO } from "../../../theme";

const FPS = VIDEO.FPS;

const PROBLEM_FIRST_TREE = [
  { name: "deploy-to-prod/", indent: 0, icon: "folder" as const, highlight: true },
  { name: "SKILL.md", indent: 1, icon: "markdown" as const },
  { name: "scripts/", indent: 1, icon: "folder" as const, highlight: true },
  { name: "deploy.sh", indent: 2, icon: "code" as const },
  { name: "rollback.sh", indent: 2, icon: "code" as const },
  { name: "health-check.sh", indent: 2, icon: "code" as const },
];

const TOOL_FIRST_TREE = [
  { name: "linear-workflow/", indent: 0, icon: "folder" as const, highlight: true },
  { name: "SKILL.md", indent: 1, icon: "markdown" as const },
  { name: "references/", indent: 1, icon: "folder" as const, highlight: true },
  { name: "best-practices.md", indent: 2, icon: "file" as const },
  { name: "api-patterns.md", indent: 2, icon: "file" as const },
];

const PROBLEM_FIRST_CODE = `# SKILL.md excerpt
Steps:
1. Run health check
2. Deploy to staging
3. Run smoke tests
4. Promote to prod`;

const TOOL_FIRST_CODE = `# SKILL.md excerpt
Guidance:
- Always check issue status
- Link PRs to issues
- Use project labels`;

/**
 * Scene 05: #3 — Choose Problem-First or Tool-First
 * Title → two-column concept → concrete file tree examples → takeaway
 * Duration: ~30s = 1800 frames
 */
export const Scene05: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Part 1: Title card */}
      <Sequence from={0} durationInFrames={FPS * 4}>
        <Scene>
          <TitleCard
            number={3}
            title="Problem-First or Tool-First"
            accentColor={COLORS.highlight}
            enterFrame={0}
            exitFrame={FPS * 3}
          />
        </Scene>
      </Sequence>

      {/* Part 2: Concept — two approaches */}
      <Sequence from={FPS * 4} durationInFrames={FPS * 10}>
        <ConceptSection />
      </Sequence>

      {/* Part 3: Concrete file tree examples */}
      <Sequence from={FPS * 14} durationInFrames={FPS * 12}>
        <ConcreteExample />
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

const ConceptSection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Scene>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 40,
          width: "100%",
          maxWidth: 1400,
        }}
      >
        <div style={{ display: "flex", gap: 40 }}>
          {/* Problem-First column */}
          <ApproachColumn
            title="Problem-First"
            color={COLORS.primary}
            description={"User describes outcome,\nSkill orchestrates tools"}
            steps={["Parse intent", "Select tools", "Execute chain"]}
            delay={0}
          />

          {/* Vertical divider */}
          <div
            style={{
              width: 1,
              background: `linear-gradient(to bottom, transparent, ${COLORS.border}, transparent)`,
              alignSelf: "stretch",
            }}
          />

          {/* Tool-First column */}
          <ApproachColumn
            title="Tool-First"
            color={COLORS.accent}
            description={"User has MCP access,\nSkill teaches best practices"}
            steps={["Validate inputs", "Handle errors", "Use patterns"]}
            delay={20}
          />
        </div>

        {/* Key insight */}
        <InsightText delay={60} />
      </div>
    </Scene>
  );
};

const ApproachColumn: React.FC<{
  title: string;
  color: string;
  description: string;
  steps: string[];
  delay: number;
}> = ({ title, color, description, steps, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 20,
        opacity: titleProgress,
        transform: `translateY(${(1 - titleProgress) * 30}px)`,
      }}
    >
      <h3
        style={{
          fontSize: FONT_SIZES.xl,
          fontWeight: 700,
          color,
          fontFamily: FONTS.heading,
          margin: 0,
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: FONT_SIZES.sm,
          color: COLORS.textDim,
          fontFamily: FONTS.body,
          margin: 0,
          whiteSpace: "pre-line",
          lineHeight: 1.5,
        }}
      >
        {description}
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {steps.map((step, i) => (
          <Node
            key={i}
            label={step}
            color={color}
            size="md"
            enterFrame={delay + 20 + i * 12}
          />
        ))}
      </div>
    </div>
  );
};

const InsightText: React.FC<{ delay: number }> = ({ delay }) => {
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
        color: COLORS.highlight,
        fontWeight: 700,
        fontFamily: FONTS.heading,
        textAlign: "center",
        opacity: progress,
        transform: `translateY(${(1 - progress) * 20}px)`,
      }}
    >
      Problem-first = orchestrator &nbsp;&nbsp; Tool-first = advisor
    </div>
  );
};

const ConcreteExample: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerProgress = spring({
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
        <div
          style={{
            fontSize: FONT_SIZES.xl,
            color: COLORS.accent,
            fontWeight: 700,
            fontFamily: FONTS.heading,
            opacity: headerProgress,
            transform: `translateY(${(1 - headerProgress) * 20}px)`,
          }}
        >
          Concrete Example
        </div>

        <div style={{ display: "flex", gap: 40 }}>
          {/* Problem-First side */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                fontSize: FONT_SIZES.lg,
                fontWeight: 700,
                color: COLORS.primary,
                fontFamily: FONTS.heading,
              }}
            >
              Problem-First
            </div>
            <FileTree entries={PROBLEM_FIRST_TREE} enterFrame={15} staggerInterval={6} />
            <CodeBlock code={PROBLEM_FIRST_CODE} language="markdown" enterFrame={60} />
          </div>

          {/* Divider */}
          <div
            style={{
              width: 1,
              background: `linear-gradient(to bottom, transparent, ${COLORS.border}, transparent)`,
              alignSelf: "stretch",
            }}
          />

          {/* Tool-First side */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                fontSize: FONT_SIZES.lg,
                fontWeight: 700,
                color: COLORS.accent,
                fontFamily: FONTS.heading,
              }}
            >
              Tool-First
            </div>
            <FileTree entries={TOOL_FIRST_TREE} enterFrame={30} staggerInterval={6} />
            <CodeBlock code={TOOL_FIRST_CODE} language="markdown" enterFrame={80} />
          </div>
        </div>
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
      Scripts for orchestration, References for guidance
    </div>
  );
};
