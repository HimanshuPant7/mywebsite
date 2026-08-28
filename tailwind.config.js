module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
    "./*.jsx",
    "./components/**/*.jsx",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#003135',
        'primary-600': '#024950',
        accent: '#964734',
        teal: '#0FA4AF',
        'teal-100': '#AFDDE5',
      },
      fontFamily: {
        serif: ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
