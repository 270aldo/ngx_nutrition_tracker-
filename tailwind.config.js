/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6D00FF',
          hover: '#5b00d6',
          light: '#a78bfa',
          dark: '#4c1d95',
        },
        background: {
          DEFAULT: '#030005',
          surface: 'rgba(10, 10, 12, 0.6)',
          elevated: '#0A0A0C',
        },
        border: {
          DEFAULT: 'rgba(255, 255, 255, 0.08)',
          subtle: 'rgba(255, 255, 255, 0.05)',
        },
      },
      fontFamily: {
        'space': ['SpaceGrotesk'],
        'space-medium': ['SpaceGrotesk-Medium'],
        'space-bold': ['SpaceGrotesk-Bold'],
        'inter': ['Inter'],
        'inter-medium': ['Inter-Medium'],
        'inter-semibold': ['Inter-SemiBold'],
      },
    },
  },
  plugins: [],
};
