import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        heroImg: "url(public/cover1.jpg) ",
      },
      colors: {
        RoyalBlueDark: '#0C1755',
        Indigodye: '#00467A',
        BabyBlueEye: '#A1C6EA',
        HoneyYellow: '#FFB400',
        RoseMadder: '#DF2935',
      },
    },
  },
  plugins: [],
};
export default config;
