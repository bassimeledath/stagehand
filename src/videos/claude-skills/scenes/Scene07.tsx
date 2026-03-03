import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from "remotion";
import { Scene, TitleCard, Comparison, CodeBlock } from "../../../components";
import { COLORS, FONTS, FONT_SIZES, VIDEO } from "../../../theme";

const FPS = VIDEO.FPS;

const BAD_INSTRUCTION = `"Make sure to validate
things properly"`;

const GOOD_INSTRUCTION = `"CRITICAL: Before calling
create_project, verify:
- name is non-empty
- >= 1 team member
- start date not in past"`;

const SKILL_INSTRUCTION = `# In SKILL.md:

After generating output,
ALWAYS run:
  scripts/validate.sh`;

const BASH_SCRIPT = `#!/bin/bash
set -e

# Validate output
if [ ! -f output.json ]; then
  echo 'ERROR: no output'
  exit 1
fi

# Check required fields
jq '.name' output.json > /dev/null
jq '.status' output.json > /dev/null

echo 'Validation passed'`;

/**
 * Scene 07: #5 — Validate with Code, Not Words
 * Title → BAD vs GOOD instructions → validation script example → takeaway
 * Duration: ~30s = 1800 frames
 */
export const Scene07: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Part 1: Title card */}
      <Sequence from={0} durationInFrames={FPS * 4}>
        <Scene>
          <TitleCard
            number={5}
            title="Validate with Code, Not Words"
            accentColor={COLORS.success}
            enterFrame={0}
            exitFrame={FPS * 3}
          />
        </Scene>
      </Sequence>

      {/* Part 2: BAD vs GOOD instructions */}
      <Sequence from={FPS * 4} durationInFrames={FPS * 8}>
        <InstructionComparison />
      </Sequence>

      {/* Part 3: Validation script example */}
      <Sequence from={FPS * 12} durationInFrames={FPS * 14}>
        <ScriptExample />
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

const InstructionComparison: React.FC = () => {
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
            color: COLORS.success,
            fontWeight: 700,
            fontFamily: FONTS.heading,
          }}
        >
          #5 — Instructions
        </div>

        <Comparison
          leftLabel="BAD"
          rightLabel="GOOD"
          leftVariant="bad"
          rightVariant="good"
          enterFrame={10}
          left={
            <div
              style={{
                backgroundColor: COLORS.surface,
                border: `1px solid ${COLORS.negative}40`,
                borderRadius: 12,
                padding: 20,
                fontFamily: FONTS.code,
                fontSize: FONT_SIZES.base,
                color: COLORS.text,
                whiteSpace: "pre-line",
                lineHeight: 1.6,
              }}
            >
              {BAD_INSTRUCTION}
            </div>
          }
          right={
            <div
              style={{
                backgroundColor: COLORS.surface,
                border: `1px solid ${COLORS.success}40`,
                borderRadius: 12,
                padding: 20,
                fontFamily: FONTS.code,
                fontSize: FONT_SIZES.base,
                color: COLORS.text,
                whiteSpace: "pre-line",
                lineHeight: 1.6,
              }}
            >
              {GOOD_INSTRUCTION}
            </div>
          }
        />
      </div>
    </Scene>
  );
};

const ScriptExample: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const annotationProgress = spring({
    frame: frame - 180,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });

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
        <div style={{ display: "flex", gap: 40, alignItems: "flex-start" }}>
          {/* SKILL.md instruction */}
          <div style={{ flex: 1 }}>
            <CodeBlock
              code={SKILL_INSTRUCTION}
              language="markdown"
              enterFrame={0}
              lineByLine
              lineInterval={6}
            />
          </div>

          {/* Arrow */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: FONT_SIZES["2xl"],
              color: COLORS.accent,
              paddingTop: 60,
              opacity: spring({
                frame: frame - 50,
                fps,
                config: { damping: 12, mass: 0.5, stiffness: 100 },
              }),
            }}
          >
            →
          </div>

          {/* Bash script */}
          <div style={{ flex: 1.3 }}>
            <CodeBlock
              code={BASH_SCRIPT}
              language="bash"
              enterFrame={60}
              lineByLine
              lineInterval={4}
              highlights={{ lines: [2], color: `${COLORS.primary}15` }}
            />
          </div>
        </div>

        {/* Annotation for set -e */}
        <div
          style={{
            fontSize: FONT_SIZES.base,
            color: COLORS.primary,
            fontFamily: FONTS.body,
            textAlign: "center",
            opacity: annotationProgress,
            transform: `translateY(${(1 - annotationProgress) * 15}px)`,
          }}
        >
          set -e = fail fast on any error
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
      Code is deterministic; language interpretation isn't
    </div>
  );
};
