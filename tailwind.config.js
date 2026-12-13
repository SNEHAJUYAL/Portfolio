/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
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
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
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
        // Scrapbook custom colors
        paper: {
          DEFAULT: '#F2E8D5',
          dark: '#E6D7C3',
          light: '#FDFBF7',
        },
        terracotta: '#A84B3A', // darkened from #D97B6C for WCAG AA text contrast (decor keeps the original)
        sage: '#8FB8A8',
        'sage-ink': '#3F6B5C', // readable sage for text
        coffee: '#4A4238',
        cream: '#FDFBF7',
        sticky: {
          yellow: '#FFF9C4',
          blue: '#E3F2FD',
          pink: '#FCE4EC',
          green: '#E8F5E9',
        }
      },
      fontFamily: {
        'sans': ['"DM Sans"', 'system-ui', 'sans-serif'],
        'pixel': ['Silkscreen', 'monospace'],
        'serif': ['"Instrument Serif"', 'Georgia', 'serif'],
        'handwritten': ['Caveat', 'cursive'],
        'marker': ['Permanent Marker', 'cursive'],
        'body': ['Kalam', 'cursive'],
        'typewriter': ['Courier Prime', 'monospace'],
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xs: "calc(var(--radius) - 6px)",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        'polaroid': '0 8px 30px rgba(0, 0, 0, 0.12)',
        'sticky': '2px 3px 10px rgba(0, 0, 0, 0.15)',
        'sticker': '0 4px 15px rgba(0, 0, 0, 0.2)',
        'lifted': '0 12px 40px rgba(0, 0, 0, 0.25)',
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
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "sway": {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        "shine": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "typewriter": {
          "0%": { width: "0" },
          "100%": { width: "100%" },
        },
        "blink": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "pop-in": {
          "0%": { transform: "scale(0) rotate(-10deg)", opacity: "0" },
          "70%": { transform: "scale(1.1) rotate(2deg)" },
          "100%": { transform: "scale(1) rotate(0deg)", opacity: "1" },
        },
        "peel": {
          "0%": { transform: "translateY(-50px) rotate(-5deg)", opacity: "0" },
          "100%": { transform: "translateY(0) rotate(0deg)", opacity: "1" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "caret-blink": "caret-blink 1.25s ease-out infinite",
        "float": "float 3s ease-in-out infinite",
        "sway": "sway 4s ease-in-out infinite",
        "shine": "shine 2s linear infinite",
        "typewriter": "typewriter 2s steps(30) forwards",
        "blink": "blink 0.7s infinite",
        "pop-in": "pop-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards",
        "peel": "peel 0.5s ease-out forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
