export const Colors = {
  // Primary brand
  navy: '#0A1628',
  navyLight: '#112240',
  navyMid: '#1a3560',

  // Accent
  gold: '#F4A924',
  goldLight: '#fbbf4a',
  goldPale: '#fef9ed',

  // App background
  cream: '#FDFAF4',

  // Status
  green: '#2D9B6F',

  // Utility
  white: '#ffffff',

  // Text
  textPrimary: '#0A1628',
  textSecondary: '#4a5568',
  textMuted: '#8a9bb0',

  // Border
  border: '#e8edf5',

  // Badge — Government Scheme (PPF, SSY, Post Office RD, NPS)
  badgeGovBg: '#e6f7f0',
  badgeGovText: '#1a7a52',

  // Badge — Mutual Fund (ELSS, Balanced Advantage, Nifty 50)
  badgeMfBg: '#e8f0fb',
  badgeMfText: '#1a56a0',

  // Badge — Gold (Sovereign Gold Bonds)
  badgeGoldBg: '#fef3d8',
  badgeGoldText: '#9a6c00',

  // Badge — Bank Scheme (Bank FD)
  badgeBankBg: '#f0eafa',
  badgeBankText: '#6334a8',

  // Badge — NPS
  badgeNpsBg: '#fff0e6',
  badgeNpsText: '#a03000',
} as const;

export type ColorKey = keyof typeof Colors;
export type ColorValue = (typeof Colors)[ColorKey];
