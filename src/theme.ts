/** Creative Chaos Dark palette and design tokens */

export const COLORS = {
  bg: "#0d1117",
  surface: "#161b22",
  surfaceHover: "#1c2129",
  border: "#30363d",
  borderLight: "#3a424b",

  primary: "#ff6b9d",
  primaryDim: "#cc5580",
  accent: "#64ffda",
  accentDim: "#4dcfb0",
  highlight: "#ffd700",
  highlightDim: "#ccac00",
  success: "#66ff66",
  negative: "#ff4444",

  text: "#e6edf3",
  textDim: "#8b949e",
  textMuted: "#6e7681",

  // Scene-specific accents
  sceneColors: [
    "#ff6b9d", // Scene 1 - primary pink
    "#64ffda", // Scene 2 - accent teal
    "#ff6b9d", // Scene 3 - primary pink
    "#ffd700", // Scene 4 - highlight gold
    "#64ffda", // Scene 5 - accent teal
    "#ff6b9d", // Scene 6 - primary pink
    "#66ff66", // Scene 7 - success green
    "#ff4444", // Scene 8 - negative red (context budget)
  ],
} as const;

export const FONTS = {
  heading: "Inter",
  body: "Inter",
  code: "JetBrains Mono",
} as const;

export const FONT_SIZES = {
  xs: 14,
  sm: 16,
  base: 18,
  lg: 22,
  xl: 28,
  "2xl": 36,
  "3xl": 48,
  "4xl": 64,
} as const;

export const SPACING = {
  xs: 8,
  sm: 16,
  md: 24,
  lg: 32,
  xl: 48,
  "2xl": 64,
  "3xl": 96,
} as const;

export const VIDEO = {
  FPS: 60,
  WIDTH: 1920,
  HEIGHT: 1080,
  DURATION_SECONDS: 180, // 3 minutes default
} as const;

export const SAFE_AREA = {
  x: 80,
  y: 60,
  width: VIDEO.WIDTH - 160,
  height: VIDEO.HEIGHT - 120,
} as const;

export type ColorToken = keyof typeof COLORS;
