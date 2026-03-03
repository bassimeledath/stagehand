import React from "react";
import { Composition } from "remotion";
import { VIDEO } from "./theme";
import "./utils/fonts";
import "./style.css";

import { ClaudeSkills } from "./videos/claude-skills";

/** Total duration: 5+12+30*6 = 197 seconds */
const TOTAL_DURATION = 197;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ClaudeSkills"
        component={ClaudeSkills}
        durationInFrames={VIDEO.FPS * TOTAL_DURATION}
        fps={VIDEO.FPS}
        width={VIDEO.WIDTH}
        height={VIDEO.HEIGHT}
      />
    </>
  );
};
