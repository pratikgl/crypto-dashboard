import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(0 0% 7%)',
        foreground: 'hsl(0 0% 98%)',
        card: 'hsl(0 0% 10%)',
        muted: 'hsl(0 0% 20%)',
        primary: {
          DEFAULT: '#22c55e',
          foreground: '#0a0a0a'
        },
        danger: '#ef4444'
      },
      borderRadius: {
        lg: '0.75rem',
        md: '0.5rem',
        sm: '0.375rem'
      }
    }
  },
  plugins: []
} satisfies Config

