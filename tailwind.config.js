/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // 主色系 - 溫暖黃色系 (Japanese Pop Yellow)
        primary: {
          50: '#fffbeb',   // 極淺奶油黃
          100: '#fef3c7',  // 淺奶黃
          200: '#fde68a',  // 亮黃
          300: '#fcd34d',  // 陽光黃
          400: '#fbbf24',  // 溫暖黃
          500: '#f59e0b',  // 主黃色 (橘黃)
          600: '#d97706',  // 深橘黃
          700: '#b45309',  // 深黃
          800: '#92400e',  // 棕黃
          900: '#78350f',  // 深棕黃
        },
        // 次要色系 - 清新綠色系 (Japanese Pop Green)
        secondary: {
          50: '#f0fdf4',   // 極淺薄荷綠
          100: '#dcfce7',  // 淺薄荷綠
          200: '#bbf7d0',  // 亮薄荷綠
          300: '#86efac',  // 清新綠
          400: '#4ade80',  // 生動綠
          500: '#22c55e',  // 主綠色 (草綠)
          600: '#16a34a',  // 深草綠
          700: '#15803d',  // 森林綠
          800: '#166534',  // 深綠
          900: '#14532d',  // 墨綠
        },
        // 日系普普風輔助色系
        accent: {
          pink: '#fbbf24',    // 溫暖橘粉
          purple: '#a855f7',  // 活潑紫
          blue: '#3b82f6',    // 清新藍
          orange: '#fb923c',  // 活力橘
        }
      },
      fontFamily: {
        'sans': ['Inter', 'Noto Sans TC', 'system-ui', 'sans-serif'],
        'heading': ['Noto Sans TC', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        'container': '1440px',
      },
      container: {
        center: true,
        padding: '1.5rem',
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '2xl': '1440px',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'float-slow': 'float 4s ease-in-out infinite',
        'float-fast': 'float 2s ease-in-out infinite',
        'bounce-gentle': 'bounceGentle 2s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'wave': 'wave 6s ease-in-out infinite',
        'colorful-glow': 'colorfulGlow 4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(2deg)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0px) scale(1)' },
          '50%': { transform: 'translateY(-5px) scale(1.02)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '0.9' },
        },
        wave: {
          '0%': { transform: 'rotate(0deg)' },
          '10%': { transform: 'rotate(14deg)' },
          '20%': { transform: 'rotate(-8deg)' },
          '30%': { transform: 'rotate(14deg)' },
          '40%': { transform: 'rotate(-4deg)' },
          '50%': { transform: 'rotate(10deg)' },
          '60%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        colorfulGlow: {
          '0%, 100%': { 
            boxShadow: '0 0 20px rgba(251, 191, 36, 0.3), 0 0 40px rgba(34, 197, 94, 0.2)' 
          },
          '25%': { 
            boxShadow: '0 0 20px rgba(34, 197, 94, 0.4), 0 0 40px rgba(168, 85, 247, 0.2)' 
          },
          '50%': { 
            boxShadow: '0 0 20px rgba(168, 85, 247, 0.3), 0 0 40px rgba(59, 130, 246, 0.3)' 
          },
          '75%': { 
            boxShadow: '0 0 20px rgba(59, 130, 246, 0.4), 0 0 40px rgba(251, 191, 36, 0.2)' 
          },
        },
      },
      dropShadow: {
        'colorful': [
          '0 4px 6px rgba(251, 191, 36, 0.2)',
          '0 10px 15px rgba(34, 197, 94, 0.1)'
        ],
        'pop-yellow': '0 8px 25px rgba(251, 191, 36, 0.3)',
        'pop-green': '0 8px 25px rgba(34, 197, 94, 0.3)',
        'pop-mixed': [
          '0 4px 12px rgba(251, 191, 36, 0.2)',
          '0 8px 20px rgba(34, 197, 94, 0.15)'
        ],
      },
    },
  },
  plugins: [],
}