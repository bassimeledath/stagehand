import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Scene, TitleCard } from "../../../components";
import { VIDEO } from "../../../theme";

const FPS = VIDEO.FPS;

/**
 * Scene 01: Main Title Card
 * "6 Ways to Get the Most Out of Claude Skills"
 * Big title with signature underline, hold, fade out.
 * Duration: ~5s = 300 frames
 */
export const Scene01: React.FC = () => {
  return (
    <AbsoluteFill>
      <Scene>
        <TitleCard
          title="6 Ways to Get the Most Out of Claude Skills"
          enterFrame={0}
          exitFrame={FPS * 4}
        />
      </Scene>
    </AbsoluteFill>
  );
};
