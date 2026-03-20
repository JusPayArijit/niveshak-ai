// Sora — Primary English font
export const Fonts = {
  // Sora weights
  soraRegular: 'Sora_400Regular',
  soraMedium: 'Sora_500Medium',
  soraSemiBold: 'Sora_600SemiBold',
  soraBold: 'Sora_700Bold',
  soraExtraBold: 'Sora_800ExtraBold',

  // Noto Sans Devanagari — Hindi font
  hindiRegular: 'NotoSansDevanagari_400Regular',
  hindiMedium: 'NotoSansDevanagari_500Medium',
  hindiSemiBold: 'NotoSansDevanagari_600SemiBold',
  hindiBold: 'NotoSansDevanagari_700Bold',
} as const;

export type FontKey = keyof typeof Fonts;
export type FontValue = (typeof Fonts)[FontKey];

// Font size scale
export const FontSizes = {
  xs: 11,
  sm: 13,
  base: 15,
  md: 16,
  lg: 18,
  xl: 20,
  '2xl': 22,
  '3xl': 26,
  '4xl': 30,
  '5xl': 36,
} as const;

export type FontSizeKey = keyof typeof FontSizes;

// Line height scale
export const LineHeights = {
  tight: 1.2,
  snug: 1.35,
  normal: 1.5,
  relaxed: 1.65,
  loose: 1.8,
} as const;
