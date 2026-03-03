import { useCurrentFrame, interpolate } from "remotion";

/**
 * Linear 0→1 fill over a frame range.
 * Useful for progress bars and linear animations.
 */
export function useProgress(startFrame: number, endFrame: number): number {
  const frame = useCurrentFrame();

  return interpolate(frame, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}
