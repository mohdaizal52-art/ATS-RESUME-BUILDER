/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Adding specific slate depths for better layering
        dark: {
          900: '#0f172a',
          800: '#1e293b',
          700: '#334155',
        }
      },
      boxShadow: {
        glass: "0 10px 40px rgba(15, 23, 42, 0.7)",
        'glass-hover': "0 20px 50px rgba(168, 85, 247, 0.2)"
      },
      backdropBlur: {
        xs: "2px"
      },
      // This helps with the 'border' part of glassmorphism
      borderColor: {
        'white-10': 'rgba(255, 255, 255, 0.1)',
      }
    }
  },
  plugins: []
};