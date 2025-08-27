
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#000000',   // primary color
        secondary: '#00aeef', // secondary color
        gold: "#FFD700",
        darkblue: "#0b1359",
      },
      animation: {
        spin360: 'spin360 1s linear', 
        scroll: 'scroll 40s linear infinite',
      },
      keyframes: {
        spin360: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        scroll: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'], 
      },
      clipPath: {
        hexagon: "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)",
      },
    },
  },
  plugins: [
    require('tailwind-clip-path'),
  ],
}
