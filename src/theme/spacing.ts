/**
 * Kage App - Spacing System
 * Based on 4px baseline grid
 */

export const spacing = {
  // Base unit: 4px
  xs: 4,    // Extra Small - 4px
  s: 8,     // Small - 8px  
  m: 16,    // Medium - 16px
  l: 24,    // Large - 24px
  xl: 32,   // Extra Large - 32px
  xxl: 48,  // Double Extra Large - 48px
  
  // Special cases
  zero: 0,
  auto: 'auto' as const,
} as const;

export type SpacingKey = keyof typeof spacing;