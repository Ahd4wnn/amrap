export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Lora', 'serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      colors: {
        primary: '#1D1D1F',
        secondary: '#6E6E73',
        tertiary: '#AEAEB2',
        blue: '#0071E3',
        ivory: '#FAF9F6',
      },
      maxWidth: {
        content: '1080px',
      },
    },
  },
  plugins: [],
}
