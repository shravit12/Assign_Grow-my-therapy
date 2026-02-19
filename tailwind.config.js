/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        gopherMedium: ['GopherMedium', 'sans-serif'],
        gopherRegular: ['GopherRegular', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
