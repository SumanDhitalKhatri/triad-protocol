/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
      extend: {
          "colors": {
              "tertiary-fixed": "#6ffbbe",
              "background": "#0f1418",
              "primary": "#8ed5ff",
              "secondary-fixed": "#ffdf9f",
              "outline-variant": "#3e484f",
              "surface-container-highest": "#303539",
              "on-tertiary-fixed": "#002113",
              "inverse-surface": "#dee3e8",
              "surface-dim": "#0f1418",
              "on-surface": "#dee3e8",
              "on-tertiary-container": "#004e34",
              "primary-fixed-dim": "#7bd0ff",
              "primary-fixed": "#c4e7ff",
              "on-surface-variant": "#bdc8d1",
              "surface-container-lowest": "#0a0f12",
              "on-primary-container": "#004965",
              "inverse-on-surface": "#2c3135",
              "surface-bright": "#343a3e",
              "on-background": "#dee3e8",
              "on-secondary-fixed": "#261a00",
              "inverse-primary": "#00668a",
              "on-tertiary-fixed-variant": "#005236",
              "on-primary": "#00354a",
              "primary-container": "#38bdf8",
              "surface-variant": "#303539",
              "surface-container": "#1b2024",
              "surface-container-low": "#171c20",
              "secondary": "#ffc640",
              "error": "#ffb4ab",
              "surface": "#0f1418",
              "on-primary-fixed-variant": "#004c69",
              "on-secondary-fixed-variant": "#5c4300",
              "secondary-container": "#e3aa00",
              "tertiary-fixed-dim": "#4edea3",
              "on-error": "#690005",
              "outline": "#87929a",
              "surface-container-high": "#252b2e",
              "on-primary-fixed": "#001e2c",
              "secondary-fixed-dim": "#f9bd22",
              "on-error-container": "#ffdad6",
              "on-secondary": "#402d00",
              "tertiary": "#56e5a9",
              "tertiary-container": "#30c88f",
              "on-secondary-container": "#5a4100",
              "error-container": "#93000a",
              "surface-tint": "#7bd0ff",
              "on-tertiary": "#003824"
          },
          "borderRadius": {
              "DEFAULT": "0.125rem",
              "lg": "0.25rem",
              "xl": "0.5rem",
              "full": "0.75rem"
          },
          "spacing": {
              "xl": "48px",
              "gutter": "24px",
              "xs": "4px",
              "unit": "4px",
              "lg": "24px",
              "sm": "8px",
              "md": "16px",
              "container-max": "1280px"
          },
          "fontFamily": {
              "headline-md": ["Hanken Grotesk"],
              "body-lg": ["Inter"],
              "body-md": ["Inter"],
              "headline-lg": ["Hanken Grotesk"],
              "display-lg": ["Hanken Grotesk"],
              "label-sm": ["JetBrains Mono"]
          },
          "fontSize": {
              "headline-md": ["24px", { "lineHeight": "1.2", "letterSpacing": "-0.01em", "fontWeight": "600" }],
              "body-lg": ["18px", { "lineHeight": "1.6", "letterSpacing": "0", "fontWeight": "400" }],
              "body-md": ["16px", { "lineHeight": "1.5", "letterSpacing": "0", "fontWeight": "400" }],
              "headline-lg": ["32px", { "lineHeight": "1.2", "letterSpacing": "-0.01em", "fontWeight": "600" }],
              "display-lg": ["48px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700" }],
              "label-sm": ["12px", { "lineHeight": "1", "letterSpacing": "0.05em", "fontWeight": "500" }]
          }
      }
  },
  plugins: [],
}
