/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(0, 0%, 98%)",
        accent: "hsl(165, 70%, 50%)",
        primary: "hsl(210, 95%, 45%)",
        surface: "hsl(0, 0%, 100%)",
        secondary: "hsl(220, 15%, 35%)",
        "text-primary": "hsl(220, 10%, 15%)",
        "text-secondary": "hsl(220, 10%, 35%)",
        muted: {
          DEFAULT: "hsl(220, 10%, 35%)",
          foreground: "hsl(220, 10%, 35%)"
        },
        destructive: "hsl(0, 84%, 60%)",
        border: "hsl(220, 13%, 91%)",
        input: "hsl(220, 13%, 91%)",
        ring: "hsl(210, 95%, 45%)"
      },
      borderRadius: {
        lg: "12px",
        md: "8px",
        sm: "4px",
        xl: "16px"
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px"
      },
      boxShadow: {
        sm: "0 4px 12px hsla(0, 0%, 0%, 0.04)",
        md: "0 8px 24px hsla(0, 0%, 0%, 0.08)",
        lg: "0 12px 32px hsla(0, 0%, 0%, 0.12)"
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      transitionTimingFunction: {
        "ease": "cubic-bezier(0.4, 0, 0.2, 1)"
      },
      transitionDuration: {
        "base": "200ms",
        "fast": "100ms"
      }
    },
  },
  plugins: [],
}