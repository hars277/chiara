/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./context/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        chiarra: {
          primary: "#021071",
          secondary: "#F6D5BA",
          highlight: "#DCE6E7",
          ink: "#0A1637",
          mist: "#E9EEF5"
        }
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(246,213,186,.15), 0 24px 60px rgba(2,16,113,.18)",
        soft: "0 14px 40px rgba(2,16,113,.12)"
      },
      borderRadius: {
        luxury: "2rem"
      },
      backgroundImage: {
        hero: "radial-gradient(circle at top, rgba(246,213,186,.16), transparent 28%), linear-gradient(180deg, #021071 0%, #061646 100%)",
        surface: "linear-gradient(180deg, rgba(255,255,255,.82), rgba(242,246,252,.72))"
      }
    },
  },
  plugins: [],
}
