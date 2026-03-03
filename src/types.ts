import type { SpringConfig } from "remotion";

/** Common props shared by animated components */
export interface AnimatedProps {
  /** Frame at which the entrance animation starts */
  enterFrame?: number;
  /** Frame at which the exit animation starts */
  exitFrame?: number;
  /** Spring configuration override */
  springConfig?: Partial<SpringConfig>;
}

/** File tree entry for FileTree component */
export interface FileTreeEntry {
  name: string;
  indent: number;
  icon?: "folder" | "file" | "code" | "config" | "markdown";
  highlight?: boolean;
}

/** Code highlight range for CodeBlock */
export interface HighlightRange {
  lines: number[];
  color?: string;
}

/** Chat message for ChatBubble */
export interface ChatMessage {
  text: string;
  role: "user" | "assistant";
}

/** Arrow endpoint as pixel coordinates or element reference */
export interface ArrowPoint {
  x: number;
  y: number;
}

/** Badge variant for styling */
export type BadgeVariant =
  | "default"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "accent";

/** Grid layout props */
export interface GridProps {
  cols: number;
  gap?: number;
}

/** Comparison side content */
export interface ComparisonSide {
  label: string;
  content: React.ReactNode;
  variant: "bad" | "good";
}
