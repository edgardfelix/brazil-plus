export const theme = {
  colors: {
    green: '#0B6E3C',
    greenDark: '#07482A',
    greenSoft: '#E3F2E8',
    yellow: '#F5B301',
    yellowSoft: '#FFF3D6',
    acai: '#3B1F4E',
    acaiSoft: '#EFE7F5',
    cream: '#FFF9EF',
    paper: '#FFFFFF',
    ink: '#2B1D12',
    muted: '#6B5B4C',
    line: '#EADFCB',
  },
  radius: {
    sm: '8px',
    md: '12px',
    lg: '18px',
  },
  shadow: {
    card: '0 10px 30px rgba(43, 29, 18, 0.08)',
    lift: '0 18px 44px rgba(43, 29, 18, 0.16)',
    glowGreen: '0 0 42px rgba(11, 110, 60, 0.35)',
    glowYellow: '0 0 42px rgba(245, 179, 1, 0.45)',
  },
  font: {
    display:
      "'Avenir Next', 'Segoe UI', system-ui, -apple-system, sans-serif",
    body: "'Segoe UI', system-ui, -apple-system, Roboto, sans-serif",
  },
};

export type Theme = typeof theme;

declare module 'styled-components' {
  export interface DefaultTheme extends Theme {}
}
