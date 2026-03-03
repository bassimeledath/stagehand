import { useCurrentFrame, useVideoConfig, spring, SpringConfig } from "remotion";

interface BounceResult {
  opacity: number;
  y: number;
}

const DEFAULT_CONFIG: Partial<SpringConfig> = {
  damping: 12,
  mass: 0.5,
  stiffness: 100,
};

/**
 * Entrance animation from below with spring physics.
 * Returns opacity (0→1) and y offset (40→0).
 */
export function useBounce(
  enterFrame: number = 0,
  config?: Partial<SpringConfig>,
): BounceResult {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - enterFrame,
    fps,
    config: { ...DEFAULT_CONFIG, ...config },
  });

  return {
    opacity: progress,
    y: (1 - progress) * 40,
  };
}
