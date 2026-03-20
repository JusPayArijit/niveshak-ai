/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A1628',
          light: '#112240',
          mid: '#1a3560',
        },
        black: {
          DEFAULT: '#0D0D0D',
          card: '#1A1A1A',
          border: '#2A2A2A',
        },
        lime: {
          DEFAULT: '#A3E635',
          light: '#BEF264',
          dark: '#84CC16',
          pale: '#F0FDF0',
        },
        gold: {
          DEFAULT: '#F4A924',
          light: '#fbbf4a',
          pale: '#fef9ed',
        },
        cream: '#FDFAF4',
        green: '#2D9B6F',
        text: {
          primary: '#0A1628',
          secondary: '#4a5568',
          muted: '#8a9bb0',
        },
        border: '#e8edf5',
        // Badge colors
        badge: {
          government: {
            bg: '#e6f7f0',
            text: '#1a7a52',
          },
          'mutual-fund': {
            bg: '#e8f0fb',
            text: '#1a56a0',
          },
          gold: {
            bg: '#fef3d8',
            text: '#9a6c00',
          },
          bank: {
            bg: '#f0eafa',
            text: '#6334a8',
          },
          nps: {
            bg: '#fff0e6',
            text: '#a03000',
          },
        },
      },
      fontFamily: {
        sora: ['Sora_400Regular'],
        'sora-medium': ['Sora_500Medium'],
        'sora-semibold': ['Sora_600SemiBold'],
        'sora-bold': ['Sora_700Bold'],
        'sora-extrabold': ['Sora_800ExtraBold'],
        hindi: ['NotoSansDevanagari_400Regular'],
        'hindi-medium': ['NotoSansDevanagari_500Medium'],
        'hindi-semibold': ['NotoSansDevanagari_600SemiBold'],
        'hindi-bold': ['NotoSansDevanagari_700Bold'],
      },
      borderRadius: {
        'sm': '10px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
      },
      spacing: {
        '4.5': '18px',
        '13': '52px',
        '15': '60px',
        '18': '72px',
      },
    },
  },
  plugins: [],
};
