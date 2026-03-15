import type { CSSProperties } from "react";

export const agentWalletTheme = {
  // Core palette (must match landing page visual language)
  background: "#FFF7ED",
  card: "#FFFCF8",
  secondarySurface: "#FFF1E6",
  primary: "#FDBA74",
  primaryHover: "#FDBA74",
  primarySoft: "#FBCFE8",
  primarySecondary: "#FBCFE8",
  primarySecondarySoft: "#FDE68A",
  success: "#16A34A",
  warning: "#FDE68A",
  negative: "#DC2626",
  text: "#111111",
  textSoft: "#3A332E",
  textMuted: "#6B5B4B",
  border: "#F2DECC",
  hover: "#FFF1E6",

  // Typography (must match landing page)
  fontFamily: "\"DM Sans\", sans-serif",
  fontWeightHeader: 700,
  fontWeightBody: 400,
  fontWeightNumber: 600,

  // Radius + spacing system
  radiusCard: 20,
  radiusCardLarge: 24,
  radiusButton: 999,
  radiusInput: 12,
  pagePadding: 32,
  sectionSpacing: 24,
  cardSpacing: 20,
  rowSpacing: 12,
  transitionFast: "0.15s ease",

  // Shadows
  shadowSoft: "0 2px 12px rgba(17,17,17,0.06)",
  shadowMd: "0 4px 24px rgba(17,17,17,0.08)",
  shadowLg: "0 12px 48px rgba(17,17,17,0.1)",

  // Chart system
  chartPrimary: "#FDBA74",
  chartSecondary: "#FBCFE8",
  chartPositive: "#16A34A",
  chartNegative: "#DC2626",
  chartGrid: "#F2DECC",
} as const;

export const agentWalletThemeVars: CSSProperties = {
  ["--agent-wallet-background" as string]: agentWalletTheme.background,
  ["--agent-wallet-card" as string]: agentWalletTheme.card,
  ["--agent-wallet-secondary-surface" as string]: agentWalletTheme.secondarySurface,
  ["--agent-wallet-primary" as string]: agentWalletTheme.primary,
  ["--agent-wallet-primary-hover" as string]: agentWalletTheme.primaryHover,
  ["--agent-wallet-primary-soft" as string]: agentWalletTheme.primarySoft,
  ["--agent-wallet-primary-secondary" as string]: agentWalletTheme.primarySecondary,
  ["--agent-wallet-primary-secondary-soft" as string]:
    agentWalletTheme.primarySecondarySoft,
  ["--agent-wallet-success" as string]: agentWalletTheme.success,
  ["--agent-wallet-warning" as string]: agentWalletTheme.warning,
  ["--agent-wallet-negative" as string]: agentWalletTheme.negative,
  ["--agent-wallet-text" as string]: agentWalletTheme.text,
  ["--agent-wallet-text-soft" as string]: agentWalletTheme.textSoft,
  ["--agent-wallet-text-muted" as string]: agentWalletTheme.textMuted,
  ["--agent-wallet-border" as string]: agentWalletTheme.border,
  ["--agent-wallet-hover" as string]: agentWalletTheme.hover,
  ["--agent-wallet-radius-card" as string]: `${agentWalletTheme.radiusCard}px`,
  ["--agent-wallet-radius-card-large" as string]: `${agentWalletTheme.radiusCardLarge}px`,
  ["--agent-wallet-radius-button" as string]: `${agentWalletTheme.radiusButton}px`,
  ["--agent-wallet-radius-input" as string]: `${agentWalletTheme.radiusInput}px`,
  ["--agent-wallet-page-padding" as string]: `${agentWalletTheme.pagePadding}px`,
  ["--agent-wallet-section-spacing" as string]: `${agentWalletTheme.sectionSpacing}px`,
  ["--agent-wallet-card-spacing" as string]: `${agentWalletTheme.cardSpacing}px`,
  ["--agent-wallet-row-spacing" as string]: `${agentWalletTheme.rowSpacing}px`,
  ["--agent-wallet-transition-fast" as string]: agentWalletTheme.transitionFast,
  ["--agent-wallet-shadow-soft" as string]: agentWalletTheme.shadowSoft,
  ["--agent-wallet-shadow-md" as string]: agentWalletTheme.shadowMd,
  ["--agent-wallet-shadow-lg" as string]: agentWalletTheme.shadowLg,
  ["--agent-wallet-chart-primary" as string]: agentWalletTheme.chartPrimary,
  ["--agent-wallet-chart-secondary" as string]: agentWalletTheme.chartSecondary,
  ["--agent-wallet-chart-positive" as string]: agentWalletTheme.chartPositive,
  ["--agent-wallet-chart-negative" as string]: agentWalletTheme.chartNegative,
  ["--agent-wallet-chart-grid" as string]: agentWalletTheme.chartGrid,
};
