import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        gold: {
          DEFAULT: "hsl(45, 90%, 50%)",
          light: "hsl(45, 85%, 65%)",
          dark: "hsl(40, 85%, 40%)",
        },
        cinnabar: {
          DEFAULT: "hsl(5, 70%, 55%)",
          light: "hsl(5, 65%, 65%)",
          dark: "hsl(5, 75%, 40%)",
        },
        jade: {
          DEFAULT: "hsl(160, 40%, 45%)",
          light: "hsl(160, 35%, 60%)",
          dark: "hsl(160, 45%, 30%)",
        },
        ink: {
          DEFAULT: "hsl(0, 30%, 15%)",
          light: "hsl(0, 25%, 25%)",
          dark: "hsl(0, 35%, 8%)",
        },
        paper: {
          DEFAULT: "hsl(35, 30%, 94%)",
          light: "hsl(35, 35%, 97%)",
          dark: "hsl(30, 25%, 88%)",
        },
      },
      fontFamily: {
        serif: ['Noto Serif SC', 'serif'],
        display: ['ZCOOL XiaoWei', 'serif'],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        'red-glow': '0 0 30px hsl(0 75% 45% / 0.4), 0 0 60px hsl(0 75% 45% / 0.2)',
        'gold-glow': '0 0 30px hsl(45 90% 50% / 0.4), 0 0 60px hsl(45 90% 50% / 0.2)',
        'card-traditional': '0 4px 20px -4px hsl(0 30% 15% / 0.1)',
        'elevated': '0 20px 60px -20px hsl(0 30% 15% / 0.2)',
      },
      backgroundImage: {
        'gradient-red': 'linear-gradient(135deg, hsl(0, 75%, 45%), hsl(0, 80%, 35%))',
        'gradient-gold': 'linear-gradient(135deg, hsl(45, 90%, 55%), hsl(40, 85%, 45%))',
        'gradient-paper': 'linear-gradient(180deg, hsl(35, 30%, 96%), hsl(30, 25%, 90%))',
        'gradient-hero': 'linear-gradient(180deg, hsl(0, 60%, 25%) 0%, hsl(0, 50%, 18%) 100%)',
        'gradient-card': 'linear-gradient(145deg, hsl(35, 30%, 96%), hsl(30, 25%, 92%))',
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "bagua-rotate": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "float": "float 6s ease-in-out infinite",
        "bagua-rotate": "bagua-rotate 30s linear infinite",
        "fade-in": "fade-in 0.6s ease-out forwards",
        "scale-in": "scale-in 0.4s ease-out forwards",
        "shimmer": "shimmer 2s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
