import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from "remotion";
import { Scene, TitleCard, Node, ChatBubble, CodeBlock } from "../../../components";
import { COLORS, FONTS, FONT_SIZES, VIDEO } from "../../../theme";

const FPS = VIDEO.FPS;

const LOOP_NODES = [
  { label: "Conversation", color: COLORS.accent },
  { label: "Edge Cases", color: COLORS.highlight },
  { label: "Refined\nInstructions", color: COLORS.primary },
  { label: "Extract to\nSKILL.md", color: COLORS.success },
];

const CHAT_MESSAGES = [
  { text: "Deploy to staging", color: COLORS.accent },
  { text: "Error: missing env vars", color: COLORS.negative },
  { text: "Add env validation step", color: COLORS.highlight },
];

const EXTRACTED_CODE = `# deploy-to-prod

Steps:
1. Validate env vars
2. Run health check
3. Deploy to staging
4. Run smoke tests
5. Promote to prod`;

/**
 * Scene 06: #4 — Iterate Before You Extract
 * Title → refinement loop concept → chat bubbles to extraction → takeaway
 * Duration: ~30s = 1800 frames
 */
export const Scene06: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Part 1: Title card */}
      <Sequence from={0} durationInFrames={FPS * 4}>
        <Scene>
          <TitleCard
            number={4}
            title="Iterate Before You Extract"
            accentColor={COLORS.primary}
            enterFrame={0}
            exitFrame={FPS * 3}
          />
        </Scene>
      </Sequence>

      {/* Part 2: Refinement loop concept */}
      <Sequence from={FPS * 4} durationInFrames={FPS * 8}>
        <LoopConcept />
      </Sequence>

      {/* Part 3: Chat bubbles → extraction */}
      <Sequence from={FPS * 12} durationInFrames={FPS * 12}>
        <ChatToExtraction />
      </Sequence>

      {/* Part 4: Takeaway */}
      <Sequence from={FPS * 24} durationInFrames={FPS * 6}>
        <Scene>
          <TakeawaySection />
        </Scene>
      </Sequence>
    </AbsoluteFill>
  );
};

const LoopConcept: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Position 4 nodes in a circle
  const radius = 180;
  const centerX = 0;
  const centerY = 0;

  return (
    <Scene>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32,
        }}
      >
        <div
          style={{
            fontSize: FONT_SIZES.lg,
            color: COLORS.primary,
            fontWeight: 700,
            fontFamily: FONTS.heading,
          }}
        >
          #4 — Refinement Loop
        </div>

        {/* Circular loop of nodes */}
        <div
          style={{
            position: "relative",
            width: radius * 2 + 200,
            height: radius * 2 + 100,
          }}
        >
          {LOOP_NODES.map((node, i) => {
            const angle = (i * Math.PI * 2) / 4 - Math.PI / 2; // Start from top
            const x = centerX + Math.cos(angle) * radius + radius + 100;
            const y = centerY + Math.sin(angle) * radius + radius + 50;

            const nodeProgress = spring({
              frame: frame - i * 15,
              fps,
              config: { damping: 12, mass: 0.5, stiffness: 100 },
            });

            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: x - 70,
                  top: y - 25,
                  opacity: nodeProgress,
                  transform: `scale(${nodeProgress})`,
                }}
              >
                <div
                  style={{
                    backgroundColor: COLORS.surface,
                    border: `2px solid ${node.color}`,
                    borderRadius: 12,
                    padding: "10px 20px",
                    textAlign: "center",
                    whiteSpace: "pre-line",
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.body,
                      fontSize: FONT_SIZES.sm,
                      fontWeight: 600,
                      color: node.color,
                    }}
                  >
                    {node.label}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Arrows between nodes (simplified as curved lines) */}
          <svg
            width={radius * 2 + 200}
            height={radius * 2 + 100}
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {LOOP_NODES.map((_, i) => {
              const angle1 = (i * Math.PI * 2) / 4 - Math.PI / 2;
              const angle2 = (((i + 1) % 4) * Math.PI * 2) / 4 - Math.PI / 2;
              const x1 = centerX + Math.cos(angle1) * radius + radius + 100;
              const y1 = centerY + Math.sin(angle1) * radius + radius + 50;
              const x2 = centerX + Math.cos(angle2) * radius + radius + 100;
              const y2 = centerY + Math.sin(angle2) * radius + radius + 50;

              const arrowProgress = spring({
                frame: frame - 60 - i * 10,
                fps,
                config: { damping: 20, mass: 0.8, stiffness: 60 },
              });

              const length = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);

              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={COLORS.border}
                  strokeWidth={2}
                  strokeDasharray={length}
                  strokeDashoffset={length * (1 - arrowProgress)}
                  markerEnd="url(#arrowhead)"
                />
              );
            })}
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="7"
                refX="10"
                refY="3.5"
                orient="auto"
              >
                <polygon points="0 0, 10 3.5, 0 7" fill={COLORS.border} />
              </marker>
            </defs>
          </svg>
        </div>
      </div>
    </Scene>
  );
};

const ChatToExtraction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const metricProgress = spring({
    frame: frame - 150,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });

  return (
    <Scene>
      <div
        style={{
          display: "flex",
          gap: 60,
          width: "100%",
          maxWidth: 1400,
          alignItems: "flex-start",
        }}
      >
        {/* Chat bubbles */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {CHAT_MESSAGES.map((msg, i) => (
            <ChatBubble
              key={i}
              text={msg.text}
              role={i % 2 === 0 ? "user" : "assistant"}
              accentColor={msg.color}
              enterFrame={i * 25}
            />
          ))}

          <div
            style={{
              fontSize: FONT_SIZES.sm,
              color: COLORS.textDim,
              fontFamily: FONTS.body,
              marginTop: 8,
              opacity: spring({
                frame: frame - 80,
                fps,
                config: { damping: 12, mass: 0.5, stiffness: 100 },
              }),
            }}
          >
            Iteration 3 of 3
          </div>
        </div>

        {/* Arrow indicator */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: FONT_SIZES["2xl"],
            color: COLORS.highlight,
            opacity: spring({
              frame: frame - 100,
              fps,
              config: { damping: 12, mass: 0.5, stiffness: 100 },
            }),
            paddingTop: 60,
          }}
        >
          →
        </div>

        {/* Extracted skill */}
        <div style={{ flex: 1 }}>
          <CodeBlock
            code={EXTRACTED_CODE}
            language="markdown"
            enterFrame={110}
            lineByLine
            lineInterval={5}
          />
        </div>
      </div>

      {/* Metric callout */}
      <div
        style={{
          fontSize: FONT_SIZES.xl,
          color: COLORS.highlight,
          fontWeight: 700,
          fontFamily: FONTS.heading,
          textAlign: "center",
          marginTop: 40,
          opacity: metricProgress,
          transform: `translateY(${(1 - metricProgress) * 20}px)`,
        }}
      >
        3 iterations → 1 robust skill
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
        lineHeight: 1.5,
        maxWidth: 800,
      }}
    >
      Don't write skills from scratch
      <br />
      — extract from real conversations
    </div>
  );
};
