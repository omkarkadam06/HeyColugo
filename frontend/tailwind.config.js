/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
 extend: {
      colors: {
        'pale-cream': '#FFFDF8', 
        'mist-green': '#DDE9E1',
        'soft-moss': '#7E9D84',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      }
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        heycolugo: {
          "primary": "#1F5C4A",        // Deep Emerald
          "secondary": "#A8C3B0",      // Muted Sage
          "accent": "#C6A46A",         // Antique Gold
          "neutral": "#2B2B2B",        // Forest Charcoal (Headings)
          "base-100": "#F7F3EB",       // Warm Ivory (Main Background)
          "base-200": "#FFFDF8",       // Pale Cream (Cards)
          "success": "#5E9B72",
          "warning": "#D6A15F",
          "error": "#C96B6B",
        },
      },
    ],
  },
}