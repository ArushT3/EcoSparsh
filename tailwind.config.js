/** ECO Sparsh design tokens. Colours come from the logo and the profile deck. */
module.exports = {
  safelist: ["accent-marigold", "accent-blue", "accent-leaf"],
  content: ["./src/**/*.{html,json}", "./scripts/build.js", "./js/*.js"],
  theme: {
    screens: { sm: "640px", md: "800px", lg: "1024px", nav: "1280px" },
    extend: {
      colors: {
        ink: { DEFAULT: "#0A3A4F", soft: "#2B5163", deep: "#072C3D" }, // headings, dark sections, body text
        blue: { DEFAULT: "#2F8FC4", dark: "#1B658F", tint: "#EAF5FB" }, // logo beads; caregivers pillar
        marigold: { DEFAULT: "#F09A36", dark: "#AD5600", tint: "#FFF3E2" }, // logo "O"; elder care pillar
        leaf: { DEFAULT: "#7ED957", dark: "#1C7A3E", tint: "#EDF9E7" }, // logo "pars"; mental health pillar
      },
      fontFamily: {
        display: ['"Anek Latin"', '"Trebuchet MS"', "sans-serif"],
        sans: ['"Atkinson Hyperlegible"', '"Anek Latin"', "Verdana", "sans-serif"],
      },
      maxWidth: { page: "76rem", prose: "62ch" },
    },
  },
};
