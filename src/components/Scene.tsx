import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLORS, SAFE_AREA, VIDEO } from "../theme";

interface SceneProps {
  children: React.ReactNode;
  showDotGrid?: boolean;
  bgColor?: string;
  /** Frame to start fading in (default 0) */
  enterFrame?: number;
}

/**
 * Full-frame wrapper providing background, optional dot grid, and safe area padding.
 */
export const Scene: React.FC<SceneProps> = ({
  children,
  showDotGrid = true,
  bgColor = COLORS.bg,
  enterFrame = 0,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [enterFrame, enterFrame + 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: VIDEO.WIDTH,
        height: VIDEO.HEIGHT,
        backgroundColor: bgColor,
        position: "relative",
        overflow: "hidden",
        opacity,
        fontFamily: '"Inter", system-ui, sans-serif',
      }}
    >
      {showDotGrid && <DotGrid />}
      <div
        style={{
          position: "absolute",
          top: SAFE_AREA.y,
          left: SAFE_AREA.x,
          width: SAFE_AREA.width,
          height: SAFE_AREA.height,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </div>
    </div>
  );
};

const DotGrid: React.FC = () => {
  const dotSpacing = 40;
  const dots: React.ReactNode[] = [];

  for (let x = 0; x < VIDEO.WIDTH; x += dotSpacing) {
    for (let y = 0; y < VIDEO.HEIGHT; y += dotSpacing) {
      dots.push(
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={0.8}
          fill={COLORS.border}
          opacity={0.3}
        />,
      );
    }
  }

  return (
    <svg
      width={VIDEO.WIDTH}
      height={VIDEO.HEIGHT}
      style={{ position: "absolute", top: 0, left: 0 }}
    >
      {dots}
    </svg>
  );
};
