/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        xs: '390px',
      },
      colors: {
        iosBlue: '#007AFF',
        iosBlueDark: '#0062CC',
        appleGray: '#F2F2F7',
        appleDark: '#1D1D1F',
        ink: '#1C1C1E',
        muted: '#636366',
        liveGreen: '#009963',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        script: ['Caveat', 'cursive'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
