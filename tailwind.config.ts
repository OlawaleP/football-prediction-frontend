import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(142.1 76.2% 36.3%)',
          50: 'hsl(138.5 76.5% 96.7%)',
          100: 'hsl(140.6 84.2% 92.5%)',
          200: 'hsl(141 78.9% 85.1%)',
          300: 'hsl(141.7 76.6% 73.1%)',
          400: 'hsl(141.9 69.2% 58%)',
          500: 'hsl(142.1 70.6% 45.3%)',
          600: 'hsl(142.1 76.2% 36.3%)',
          700: 'hsl(142.4 71.8% 29.2%)',
          800: 'hsl(142.8 64.2% 24.1%)',
          900: 'hsl(143.8 61.2% 20.2%)',
          950: 'hsl(144.6 60.7% 12%)',
        },
        secondary: {
          DEFAULT: 'hsl(210 40% 98%)',
          50: 'hsl(210 40% 98%)',
          100: 'hsl(210 40% 96%)',
          200: 'hsl(214.3 31.8% 91.4%)',
          300: 'hsl(212.7 26.8% 83.9%)',
          400: 'hsl(215.4 16.3% 46.9%)',
          500: 'hsl(215.4 16.3% 46.9%)',
          600: 'hsl(215.3 19.3% 34.5%)',
          700: 'hsl(215.3 25% 26.7%)',
          800: 'hsl(217.2 32.6% 17.5%)',
          900: 'hsl(222.2 84% 4.9%)',
          950: 'hsl(229.2 84% 2.9%)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 2s infinite',
        'bounce-slow': 'bounce 2s infinite',
      }
    },
  },
  plugins: [],
}

export default config