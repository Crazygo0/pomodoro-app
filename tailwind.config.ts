import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        pomodoro: '#e94560',
        'pomodoro-dark': '#0f0f23',
        'pomodoro-darker': '#0a0a1a',
        break: '#4ade80',
        'break-dark': '#0f2318',
        'break-darker': '#0a1a12',
      },
      animation: {
        'timer-pulse': 'timerPulse 2s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        timerPulse: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.02)' },
        },
        glow: {
          '0%': { filter: 'drop-shadow(0 0 20px rgba(233, 69, 96, 0.5))' },
          '100%': { filter: 'drop-shadow(0 0 40px rgba(233, 69, 96, 0.8))' },
        },
      },
      boxShadow: {
        'pomodoro': '0 0 60px rgba(233, 69, 96, 0.3)',
        'break': '0 0 60px rgba(74, 222, 128, 0.3)',
      },
    },
  },
  plugins: [],
}

export default config
