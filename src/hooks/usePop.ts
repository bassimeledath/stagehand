import { useCurrentFrame, useVideoConfig, spring, SpringConfig } from "remotion";

interface PopResult {
  scale: number;
  opacity: number;
}

const DEFAULT_CONFIG: Partial<SpringConfig> = {
  damping: 8,
  mass: 0.4,
  stiffness: 200,
  overshootClamping: false,
};

/**
 * Scale 0→1 with overshoot for badges, icons, and small elements.
 */
export function usePop(
  enterFrame: number = 0,
  config?: Partial<SpringConfig>,
): PopResult {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - enterFrame,
    fps,
    config: { ...DEFAULT_CONFIG, ...config },
  });

  return {
    scale: progress,
    opacity: Math.min(progress * 2, 1),
  };
}
