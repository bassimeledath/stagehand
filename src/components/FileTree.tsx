import React from "react";
import { COLORS, FONTS, FONT_SIZES, SPACING } from "../theme";
import { useStagger } from "../hooks/useStagger";
import type { AnimatedProps, FileTreeEntry } from "../types";

interface FileTreeProps extends AnimatedProps {
  entries: FileTreeEntry[];
  /** Title label above the tree */
  title?: string;
  /** Stagger interval in frames */
  staggerInterval?: number;
}

const ICONS: Record<string, string> = {
  folder: "📁",
  file: "📄",
  code: "💻",
  config: "⚙️",
  markdown: "📝",
};

const FileTreeItem: React.FC<{
  entry: FileTreeEntry;
  index: number;
  enterFrame: number;
  staggerInterval: number;
}> = ({ entry, index, enterFrame, staggerInterval }) => {
  const { opacity, y } = useStagger(index, enterFrame, staggerInterval);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        paddingLeft: entry.indent * 24,
        opacity,
        transform: `translateY(${y}px)`,
        lineHeight: 1.8,
      }}
    >
      <span style={{ fontSize: FONT_SIZES.sm, width: 20, textAlign: "center" }}>
        {ICONS[entry.icon || "file"]}
      </span>
      <span
        style={{
          fontFamily: FONTS.code,
          fontSize: FONT_SIZES.sm,
          color: entry.highlight ? COLORS.accent : COLORS.text,
          fontWeight: entry.highlight ? 600 : 400,
        }}
      >
        {entry.name}
      </span>
    </div>
  );
};

/**
 * Animated directory tree with staggered reveal.
 */
export const FileTree: React.FC<FileTreeProps> = ({
  entries,
  title,
  staggerInterval = 6,
  enterFrame = 0,
}) => {
  return (
    <div
      style={{
        backgroundColor: COLORS.surface,
        borderRadius: 12,
        border: `1px solid ${COLORS.border}`,
        padding: SPACING.md,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {title && (
        <div
          style={{
            fontSize: FONT_SIZES.xs,
            color: COLORS.textMuted,
            fontFamily: FONTS.code,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            marginBottom: 12,
            paddingBottom: 8,
            borderBottom: `1px solid ${COLORS.border}`,
          }}
        >
          {title}
        </div>
      )}
      {entries.map((entry, i) => (
        <FileTreeItem
          key={i}
          entry={entry}
          index={i}
          enterFrame={enterFrame}
          staggerInterval={staggerInterval}
        />
      ))}
    </div>
  );
};
