/** @type {import('tailwindcss').Config} */
const style = require("@material-tailwind/react/utils/withMT");

module.exports = style({
  content: ["./index.html","./src/**/*.jsx","./src/**/*.js"],
  theme: {
    extend: {},
  },
  plugins: [
    require('flowbite/plugin')
  ],
  presets: [
    require('tailwindcss/defaultConfig')
  ],
})
