/** Tailwind configuration for responsive breakpoints and dark mode */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  darkMode: 'class', // enable class-based dark mode
  theme: {
    extend: {
      screens: {
        'xs': '420px', // extra small
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
