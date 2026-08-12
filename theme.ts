/**
 * Centralized design tokens for Proximity Social.
 * Import from here instead of hardcoding colors/spacing in components.
 */

export const Colors = {
  background: "#FFFFFF",
  surface: "#FFFFFF",
  surfaceMuted: "#F5F6F8",
  border: "#EAEAEE",
  textPrimary: "#14161A",
  textSecondary: "#6B7280",
  textTertiary: "#9CA3AF",
  accent: "#FF5A5F", // warm coral — proximity / energy, avoids "everything blue"
  accentMuted: "#FFE7E8",
  success: "#22B07D",
  overlayDark: "rgba(10, 10, 12, 0.55)",
  overlayGradientTop: "rgba(10, 10, 12, 0.0)",
  overlayGradientBottom: "rgba(10, 10, 12, 0.75)",
  white: "#FFFFFF",
  black: "#000000",
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const Radius = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
};

export const Typography = {
  h1: { fontSize: 28, fontWeight: "800" as const, letterSpacing: -0.5 },
  h2: { fontSize: 22, fontWeight: "700" as const, letterSpacing: -0.3 },
  h3: { fontSize: 17, fontWeight: "700" as const },
  body: { fontSize: 15, fontWeight: "400" as const },
  bodyBold: { fontSize: 15, fontWeight: "600" as const },
  caption: { fontSize: 13, fontWeight: "500" as const },
  tiny: { fontSize: 11, fontWeight: "600" as const },
};

export const Shadow = {
  card: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  floating: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 6,
  },
};

export const ReelSize = {
  width: 168,
  height: 232,
};
