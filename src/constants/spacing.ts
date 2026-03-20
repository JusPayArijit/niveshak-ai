export const Spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  10: 40,
  12: 48,
  13: 52,
  15: 60,
  18: 72,
  20: 80,
  24: 96,
} as const;

export type SpacingKey = keyof typeof Spacing;
export type SpacingValue = (typeof Spacing)[SpacingKey];

// Semantic spacing aliases
export const Layout = {
  screenPaddingH: Spacing[4],   // 16px — horizontal screen padding
  screenPaddingV: Spacing[6],   // 24px — vertical screen padding
  cardPadding: Spacing[4],      // 16px — card inner padding
  sectionGap: Spacing[8],       // 32px — gap between major sections
  itemGap: Spacing[3],          // 12px — gap between list items
  buttonHeight: 52,             // standard button height
  tabBarHeight: 64,             // bottom tab bar height
  progressBarHeight: 4,         // onboarding progress bar
} as const;
