import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { VIDEO } from "../../theme";

import { Scene01 } from "./scenes/Scene01";
import { Scene02 } from "./scenes/Scene02";
import { Scene03 } from "./scenes/Scene03";
import { Scene04 } from "./scenes/Scene04";
import { Scene05 } from "./scenes/Scene05";
import { Scene06 } from "./scenes/Scene06";
import { Scene07 } from "./scenes/Scene07";
import { Scene08 } from "./scenes/Scene08";

const FPS = VIDEO.FPS;

/**
 * Scene timing (in seconds):
 * Scene 01: Main Title        —  5s (0-5)
 * Scene 02: Roadmap           — 12s (5-17)
 * Scene 03: Progressive Disc. — 30s (17-47)
 * Scene 04: Description Eng.  — 30s (47-77)
 * Scene 05: Problem vs Tool   — 30s (77-107)
 * Scene 06: Refinement Loop   — 30s (107-137)
 * Scene 07: Validate w/ Code  — 30s (137-167)
 * Scene 08: Context Budget    — 30s (167-197)
 * Total: ~197s ≈ 3m17s
 */

const SCENES = [
  { component: Scene01, durationSec: 5 },
  { component: Scene02, durationSec: 12 },
  { component: Scene03, durationSec: 30 },
  { component: Scene04, durationSec: 30 },
  { component: Scene05, durationSec: 30 },
  { component: Scene06, durationSec: 30 },
  { component: Scene07, durationSec: 30 },
  { component: Scene08, durationSec: 30 },
];

export const ClaudeSkills: React.FC = () => {
  let currentFrame = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0d1117" }}>
      {SCENES.map((scene, i) => {
        const from = currentFrame;
        const duration = scene.durationSec * FPS;
        currentFrame += duration;

        const SceneComponent = scene.component;
        return (
          <Sequence key={i} from={from} durationInFrames={duration}>
            <SceneComponent />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
