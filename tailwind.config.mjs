/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts}'],
  theme: {
    extend: {
      colors: {
        cherry: '#C41230',
        'cherry-light': '#E8294A',
        cream: '#FAF7F4',
        'cream-dark': '#F0EAE4',
        ink: '#1A1210',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        editorial: ['"Cormorant Garamond"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
