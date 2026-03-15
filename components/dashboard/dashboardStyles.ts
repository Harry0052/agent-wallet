import type { CSSProperties } from "react";
import { agentWalletTheme } from "@/styles/theme";

export const dashboardSurfaceStyle: CSSProperties = {
  background: agentWalletTheme.card,
  border: `1px solid ${agentWalletTheme.border}`,
  boxShadow: agentWalletTheme.shadowSoft,
};

export const dashboardHoverShadow = "0 6px 18px rgba(15, 23, 42, 0.08)";

export const dashboardInsetStyle: CSSProperties = {
  background: agentWalletTheme.hover,
  border: `1px solid ${agentWalletTheme.border}`,
};

export const dashboardDashedStyle: CSSProperties = {
  background: agentWalletTheme.hover,
  border: `1px dashed ${agentWalletTheme.border}`,
};

export const dashboardPrimaryButtonStyle: CSSProperties = {
  background: agentWalletTheme.primary,
  border: `1px solid ${agentWalletTheme.primary}`,
  borderRadius: agentWalletTheme.radiusButton,
  boxShadow: "0 4px 18px rgba(253, 186, 116, 0.42)",
  color: agentWalletTheme.text,
};

export const dashboardSecondaryButtonStyle: CSSProperties = {
  background: agentWalletTheme.card,
  border: `1px solid ${agentWalletTheme.border}`,
  borderRadius: agentWalletTheme.radiusButton,
  color: agentWalletTheme.text,
};

export const dashboardChipStyle: CSSProperties = {
  background: agentWalletTheme.hover,
  border: `1px solid ${agentWalletTheme.border}`,
  color: agentWalletTheme.textMuted,
};
