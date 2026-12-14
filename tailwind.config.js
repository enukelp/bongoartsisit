/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Prompt override (c): fixed brand base tokens
        brand: {
          kaajal: '#222831',
          loha: '#393E46',
          mitti: '#948979',
          ret: '#DFD0B8',
          chandi: '#C9C6BF',
          'sindoor-dark': '#F0642A',
          'sindoor-light': '#A93212',
        },
        // Semantic tokens mapped to CSS variables (dark default / light override)
        page: 'var(--color-page)',
        surface: 'var(--color-surface)',
        raised: 'var(--color-raised)',
        text: 'var(--color-text)',
        muted: 'var(--color-muted)',
        accent: 'var(--color-accent)',
        'on-accent': 'var(--color-on-accent)',
        line: 'var(--color-line)',
        hairline: 'var(--color-hairline)',
        stud: 'var(--color-stud)',
        'focus-ring': 'var(--color-focus-ring)',
      },
      fontFamily: {
        display: ['"Yatra One"', '"Yatra One Fallback"', 'Georgia', 'serif'],
        sans: ['"Mukta"', '"Mukta Fallback"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '1100px',
      },
      fontSize: {
        hero: ['clamp(2.8rem, 8.5vw, 6rem)', { lineHeight: '1.02' }],
        section: ['clamp(1.8rem, 4vw, 2.6rem)', { lineHeight: '1.15' }],
        card: ['1.25rem', { lineHeight: '1.3' }],
        body: ['17px', { lineHeight: '1.65' }],
        small: ['0.95rem', { lineHeight: '1.5' }],
      },
    },
  },
  plugins: [],
};
