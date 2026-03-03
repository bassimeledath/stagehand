import React from "react";
import { useStagger } from "../hooks/useStagger";
import { SPACING } from "../theme";
import type { AnimatedProps } from "../types";

interface GridProps extends AnimatedProps {
  children: React.ReactNode;
  /** Number of columns */
  cols: number;
  /** Gap between cells */
  gap?: number;
  /** Stagger interval per child */
  staggerInterval?: number;
}

/**
 * N×M responsive card grid with staggered child entrances.
 */
export const Grid: React.FC<GridProps> = ({
  children,
  cols,
  gap = SPACING.md,
  staggerInterval = 8,
  enterFrame = 0,
}) => {
  const items = React.Children.toArray(children);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap,
        width: "100%",
      }}
    >
      {items.map((child, i) => (
        <GridItem
          key={i}
          index={i}
          enterFrame={enterFrame}
          staggerInterval={staggerInterval}
        >
          {child}
        </GridItem>
      ))}
    </div>
  );
};

const GridItem: React.FC<{
  children: React.ReactNode;
  index: number;
  enterFrame: number;
  staggerInterval: number;
}> = ({ children, index, enterFrame, staggerInterval }) => {
  const { opacity, y } = useStagger(index, enterFrame, staggerInterval);

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
      }}
    >
      {children}
    </div>
  );
};
