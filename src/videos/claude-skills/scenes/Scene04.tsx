import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from "remotion";
import { Scene, TitleCard, Comparison, CodeBlock, Node } from "../../../components";
import { COLORS, FONTS, FONT_SIZES, VIDEO } from "../../../theme";

const FPS = VIDEO.FPS;

const BAD_DESC = `description: >
  Helps with sprint planning`;

const GOOD_DESC = `description: >
  Plan and organize sprints
  from user stories. Use when
  user asks to plan work or
  create tickets.
  Do NOT use for simple task
  lists or data exploration.`;

/**
 * Scene 04: #2 — Engineer Your Description Field
 * Title → concept (routing classifier + formula) → BAD vs GOOD comparison → query test → takeaway
 * Duration: ~30s = 1800 frames
 */
export const Scene04: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Part 1: Title card */}
      <Sequence from={0} durationInFrames={FPS * 4}>
        <Scene>
          <TitleCard
            number={2}
            title="Engineer Your Description"
            accentColor={COLORS.highlight}
            enterFrame={0}
            exitFrame={FPS * 3}
          />
        </Scene>
      </Sequence>

      {/* Part 2: Concept — routing classifier + formula */}
      <Sequence from={FPS * 4} durationInFrames={FPS * 8}>
        <ConceptSection />
      </Sequence>

      {/* Part 3: BAD vs GOOD comparison */}
      <Sequence from={FPS * 12} durationInFrames={FPS * 10}>
        <ComparisonSection />
      </Sequence>

      {/* Part 4: Query test + Takeaway */}
      <Sequence from={FPS * 22} durationInFrames={FPS * 8}>
        <QueryTestSection />
      </Sequence>
    </AbsoluteFill>
  );
};

const ConceptSection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const insightProgress = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });

  const formulaProgress = spring({
    frame: frame - 30,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });

  return (
    <Scene>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 48,
        }}
      >
        {/* Key insight */}
        <div
          style={{
            fontSize: FONT_SIZES.xl,
            color: COLORS.highlight,
            fontWeight: 700,
            fontFamily: FONTS.heading,
            textAlign: "center",
            opacity: insightProgress,
            transform: `translateY(${(1 - insightProgress) * 20}px)`,
            maxWidth: 1000,
          }}
        >
          The description field is a routing classifier, not documentation.
        </div>

        {/* Formula bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            backgroundColor: COLORS.surface,
            border: `1px solid ${COLORS.border}`,
            borderRadius: 12,
            padding: "16px 32px",
            opacity: formulaProgress,
            transform: `translateY(${(1 - formulaProgress) * 20}px)`,
          }}
        >
          <FormulaTag label="[What]" color={COLORS.primary} delay={45} />
          <span style={{ color: COLORS.textDim, fontSize: FONT_SIZES.lg }}>+</span>
          <FormulaTag label="[When]" color={COLORS.accent} delay={55} />
          <span style={{ color: COLORS.textDim, fontSize: FONT_SIZES.lg }}>+</span>
          <FormulaTag label="[NOT]" color={COLORS.negative} delay={65} />
        </div>
      </div>
    </Scene>
  );
};

const FormulaTag: React.FC<{ label: string; color: string; delay: number }> = ({
  label,
  color,
  delay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 10, mass: 0.4, stiffness: 150 },
  });

  return (
    <span
      style={{
        fontFamily: FONTS.code,
        fontSize: FONT_SIZES.xl,
        fontWeight: 700,
        color,
        opacity: progress,
        transform: `scale(${progress})`,
      }}
    >
      {label}
    </span>
  );
};

const ComparisonSection: React.FC = () => {
  return (
    <Scene>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 24,
          width: "100%",
          maxWidth: 1400,
        }}
      >
        <div
          style={{
            fontSize: FONT_SIZES.lg,
            color: COLORS.highlight,
            fontWeight: 700,
            fontFamily: FONTS.heading,
            marginBottom: 8,
          }}
        >
          #2 — Description Field
        </div>

        <Comparison
          leftLabel="BAD"
          rightLabel="GOOD"
          leftVariant="bad"
          rightVariant="good"
          enterFrame={10}
          left={
            <CodeBlock
              code={BAD_DESC}
              language="yaml"
              enterFrame={15}
            />
          }
          right={
            <CodeBlock
              code={GOOD_DESC}
              language="yaml"
              enterFrame={30}
            />
          }
        />
      </div>
    </Scene>
  );
};

const QueryTestSection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Scene>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 48,
        }}
      >
        {/* Query tests */}
        <div style={{ display: "flex", gap: 80 }}>
          <QueryTest
            query='"Plan my sprint"'
            result="✓"
            resultColor={COLORS.success}
            delay={0}
          />
          <QueryTest
            query='"Debug my API"'
            result="✗"
            resultColor={COLORS.negative}
            delay={20}
          />
        </div>

        {/* Takeaway */}
        <TakeawayText delay={50} />
      </div>
    </Scene>
  );
};

const QueryTest: React.FC<{
  query: string;
  result: string;
  resultColor: string;
  delay: number;
}> = ({ query, result, resultColor, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });

  const resultProgress = spring({
    frame: frame - delay - 20,
    fps,
    config: { damping: 8, mass: 0.4, stiffness: 200 },
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        opacity: progress,
        transform: `translateY(${(1 - progress) * 20}px)`,
      }}
    >
      <span
        style={{
          fontFamily: FONTS.code,
          fontSize: FONT_SIZES.lg,
          color: COLORS.text,
        }}
      >
        {query}
      </span>
      <span style={{ color: COLORS.textDim, fontSize: FONT_SIZES.lg }}>→</span>
      <span
        style={{
          fontSize: FONT_SIZES["2xl"],
          fontWeight: 700,
          color: resultColor,
          transform: `scale(${resultProgress})`,
        }}
      >
        {result}
      </span>
    </div>
  );
};

const TakeawayText: React.FC<{ delay: number }> = ({ delay }) => {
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
        fontSize: FONT_SIZES.xl,
        color: COLORS.highlight,
        fontWeight: 700,
        fontFamily: FONTS.heading,
        textAlign: "center",
        opacity: progress,
        transform: `translateY(${(1 - progress) * 20}px)`,
      }}
    >
      Negative triggers prevent false matches
    </div>
  );
};
