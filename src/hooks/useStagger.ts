import { useCurrentFrame, useVideoConfig, spring, SpringConfig } from "remotion";

interface StaggerResult {
  opacity: number;
  y: number;
}

const DEFAULT_CONFIG: Partial<SpringConfig> = {
  damping: 12,
  mass: 0.5,
  stiffness: 100,
};

/**
 * Staggered entrance animation for list items.
 * Each item enters `interval` frames after the previous one.
 */
export function useStagger(
  index: number,
  enterFrame: number = 0,
  interval: number = 6,
  config?: Partial<SpringConfig>,
): StaggerResult {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const itemEnterFrame = enterFrame + index * interval;

  const progress = spring({
    frame: frame - itemEnterFrame,
    fps,
    config: { ...DEFAULT_CONFIG, ...config },
  });

  return {
    opacity: progress,
    y: (1 - progress) * 30,
  };
}
