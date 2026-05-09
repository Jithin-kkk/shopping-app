export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#020617', // Deeper black
        muted: '#9ca3af',
        accent: '#8b5cf6', // Violet
        accentSoft: '#a78bfa',
        card: 'rgba(255,255,255,0.03)',
        cardBorder: 'rgba(255,255,255,0.08)'
      },
      boxShadow: {
        glow: '0 0 80px rgba(139, 92, 246, 0.15)',
        glowHover: '0 0 100px rgba(139, 92, 246, 0.25)',
        soft: '0 18px 50px rgba(0, 0, 0, 0.4)'
      },
      backdropBlur: {
        xs: '4px',
        md: '12px',
        xl: '24px'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        shimmer: 'shimmer 2s linear infinite',
        blob: 'blob 10s infinite'
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        shimmer: {
          from: { backgroundPosition: '200% 0' },
          to: { backgroundPosition: '-200% 0' }
        },
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' }
        }
      }
    }
  },
  plugins: []
};
