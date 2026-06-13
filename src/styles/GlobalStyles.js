import { createGlobalStyle } from 'styled-components';

export const theme = {
  colors: {
    bg: '#0A0E1A',
    bgCard: '#111827',
    bgElevated: '#1A2236',
    primary: '#7C3AED',
    primaryHover: '#6D28D9',
    primaryGlow: 'rgba(124, 58, 237, 0.3)',
    accent: '#06B6D4',
    accentGlow: 'rgba(6, 182, 212, 0.3)',
    success: '#10B981',
    warning: '#F59E0B',
    danger: '#EF4444',
    text: '#F1F5F9',
    textMuted: '#94A3B8',
    textDim: '#64748B',
    border: 'rgba(124, 58, 237, 0.2)',
    borderHover: 'rgba(124, 58, 237, 0.5)',
  },
  fonts: {
    display: "'Space Grotesk', sans-serif",
    body: "'Inter', sans-serif",
    mono: "'Space Mono', monospace",
  },
  radii: {
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    full: '9999px',
  },
};

export const GlobalStyles = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    background-color: ${({ theme }) => theme.colors.bg};
    color: ${({ theme }) => theme.colors.text};
    font-family: ${({ theme }) => theme.fonts.body};
    font-size: 16px;
    line-height: 1.6;
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button {
    cursor: pointer;
    border: none;
    background: none;
    font-family: inherit;
  }

  input, textarea, select {
    font-family: inherit;
  }

  img {
    max-width: 100%;
  }

  ::-webkit-scrollbar {
    width: 6px;
  }

  ::-webkit-scrollbar-track {
    background: #0A0E1A;
  }

  ::-webkit-scrollbar-thumb {
    background: #7C3AED;
    border-radius: 3px;
  }

  /* Glow keyframe used across components */
  @keyframes pulse-glow {
    0%, 100% { box-shadow: 0 0 20px rgba(124, 58, 237, 0.3); }
    50% { box-shadow: 0 0 40px rgba(124, 58, 237, 0.6); }
  }

  @keyframes shimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-8px); }
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
