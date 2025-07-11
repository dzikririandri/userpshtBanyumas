/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Tambahkan semua file di folder src
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'], // Tambahkan font custom
 roboto: ['Roboto', 'sans-serif'], // Tambahkan font custom
      },
    
    },
  },
  plugins: [],
};
