/**
 * LiquidGlass NGX Design System - Color Tokens
 * Dark mode only
 */

export const colors = {
  // Primary - Violet
  primary: {
    DEFAULT: '#6D00FF',
    hover: '#5b00d6',
    light: '#a78bfa',
    dark: '#4c1d95',
  },

  // Backgrounds
  background: {
    DEFAULT: '#030005',
    surface: 'rgba(10, 10, 12, 0.6)',
    surfaceHover: 'rgba(255, 255, 255, 0.02)',
    elevated: '#0A0A0C',
  },

  // Text
  text: {
    primary: '#e2e8f0',
    secondary: '#94a3b8',
    muted: '#64748b',
  },

  // Borders
  border: {
    DEFAULT: 'rgba(255, 255, 255, 0.08)',
    subtle: 'rgba(255, 255, 255, 0.05)',
    hover: 'rgba(255, 255, 255, 0.1)',
    primary: 'rgba(109, 0, 255, 0.4)',
  },

  // Semantic
  success: '#22c55e',
  warning: '#f59e0b',
  error: '#ef4444',

  // Tab states
  tab: {
    active: '#6D00FF',
    activeLabel: '#a78bfa',
    activeBg: 'rgba(109, 0, 255, 0.1)',
    inactive: '#64748b',
  },
} as const;

export const effects = {
  // Glass panel
  glassPanelBg: 'rgba(10, 10, 12, 0.6)',
  glassPanelBlur: 20,
  glassPanelBorder: 'rgba(255, 255, 255, 0.08)',

  // Glow effects
  glowPrimary: '0 0 30px -5px rgba(109, 0, 255, 0.6)',
  glowPrimaryLg: '0 0 50px -5px rgba(109, 0, 255, 0.8)',
} as const;

export const spacing = {
  tabBarHeight: 80,
  tabBarPaddingBottom: 20,
  safeAreaBottom: 34,
} as const;

export const typography = {
  heading: 'SpaceGrotesk',
  body: 'Inter',
  mono: 'JetBrainsMono',
} as const;
