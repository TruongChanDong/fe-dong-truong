/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      maxWidth: {
        screen: "100vw",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      color: {
        primary: "#B88E2F",
        secondary: "#FFF3E3",
        third: "#F4F5F7",
      },
      backgroundColor: {
        primary: "#B88E2F",
        secondary: "#FFF3E3",
        third: "#F4F5F7",
      },
      screens: {
        xs: "480px",
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
        "3xl": "1920px",
      },
    },
  },
  plugins: [],
};
