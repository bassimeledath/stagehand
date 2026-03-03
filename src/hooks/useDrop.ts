import { useCurrentFrame, useVideoConfig, spring, SpringConfig } from "remotion";

interface DropResult {
  opacity: number;
  y: number;
}

const DEFAULT_CONFIG: Partial<SpringConfig> = {
  damping: 12,
  mass: 0.5,
  stiffness: 80,
};

/**
 * Exit animation downward with spring physics.
 * Returns opacity (1→0) and y offset (0→40).
 */
export function useDrop(
  exitFrame: number,
  config?: Partial<SpringConfig>,
): DropResult {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < exitFrame) {
    return { opacity: 1, y: 0 };
  }

  const progress = spring({
    frame: frame - exitFrame,
    fps,
    config: { ...DEFAULT_CONFIG, ...config },
  });

  return {
    opacity: 1 - progress,
    y: progress * 40,
  };
}
