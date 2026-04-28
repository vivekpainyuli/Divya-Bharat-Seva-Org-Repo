export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#0B1E3C",
          900: "#102A52",
        },
        surface: {
          50: "#F8FAFC",
          card: "#FFFFFF",
        },
        accent: {
          DEFAULT: "#FF8A3D",
          soft: "#FFB27A",
          hover: "#F97316",
        },
        text: {
          primary: "#0B1E3C",
          secondary: "#5B6B88",
          muted: "#6B7A99",
          inverse: "#FFFFFF",
          inverseSecondary: "#AAB6CF",
        },
        border: {
          card: "#E6ECF5",
        },
      },
      boxShadow: {
        card: "0 14px 40px rgba(11, 30, 60, 0.08)",
        "card-hover": "0 22px 54px rgba(11, 30, 60, 0.14)",
      },
      borderRadius: {
        card: "8px",
      },
    },
  },
};
