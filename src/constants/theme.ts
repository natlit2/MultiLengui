// Bright, child-friendly color palette
export const COLORS = {
  background:  '#FFF9E6',   // warm cream
  primary:     '#FF6B6B',   // coral red
  secondary:   '#4ECDC4',   // teal
  accent:      '#FFE66D',   // sunny yellow
  success:     '#6BCB77',   // green
  error:       '#FF6B6B',   // same coral for consistency
  text:        '#2D3047',   // dark navy
  white:       '#FFFFFF',
  overlay:     'rgba(0,0,0,0.4)',
};

// Large touch targets for small fingers
export const TOUCH = {
  minTargetSize: 80,    // px — WCAG recommends 44pt, we go larger for kids
  cardSize:      140,
  cardGap:       16,
};

export const FONT_SIZES = {
  xl:  48,
  lg:  32,
  md:  24,
  sm:  18,
};

export const BORDER_RADIUS = {
  card:   24,
  button: 32,
  pill:   100,
};
