/**
 * Kage App Typography System
 * 日本市場向けのフォントシステム
 */

export const typography = {
  // Display sizes
  displayXL: {
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 40,
  },
  displayL: {
    fontSize: 24,
    fontWeight: '600',
    lineHeight: 32,
  },
  
  // Heading
  heading: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 28,
  },
  
  // Body text
  bodyL: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
  },
  bodyM: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
  },
  
  // Caption/Labels
  caption: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
  },
};

// 日本語フォントスタック
export const japaneseFontStack = [
  'Hiragino Kaku Gothic ProN',
  'Hiragino Sans',
  'Yu Gothic',
  'Meiryo',
  'sans-serif',
].join(', ');

export type TypographyVariant = keyof typeof typography;