export const theme = {
  color: {
    bg: '#f5f6fa',
    surface: '#ffffff',
    border: '#e6e8ee',
    borderStrong: '#cbd0db',
    text: '#1f2330',
    textSubtle: '#5b6172',
    primary: '#5b5cff',
    primaryHover: '#4344e8',
    danger: '#e0364f',
    success: '#15a36a',
    chip: '#eef0fb',
  },
  radius: {
    sm: '6px',
    md: '10px',
    lg: '16px',
  },
  space: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
  },
  shadow: {
    card: '0 2px 12px rgba(20, 25, 40, 0.06)',
    raised: '0 8px 28px rgba(20, 25, 40, 0.1)',
  },
} as const

export type AppTheme = typeof theme
