/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Official-document palette: black ink on warm off-white paper,
        // with a single restrained deep-green accent.
        paper: '#FBFBF9',
        card: '#FFFFFF',
        cardSoft: '#F8F9F6', // subtle green-tinted card
        // Green gradient tokens for the soft gradient background
        accentGreen: {
          DEFAULT: 'rgb(var(--kyr-accent) / <alpha-value>)',
          hover: 'rgb(var(--kyr-accent-hover) / <alpha-value>)',
          soft: 'rgb(var(--kyr-accent-soft) / <alpha-value>)',
        },
        ink: '#141414',
        muted: '#5B5F5A',
        faint: '#8A8F89',
        line: '#E6E5DF',
        accent: {
          DEFAULT: 'rgb(var(--kyr-accent) / <alpha-value>)',
          hover: 'rgb(var(--kyr-accent-hover) / <alpha-value>)',
          soft: 'rgb(var(--kyr-accent-soft) / <alpha-value>)',
        },
        warn: '#8A5A00',
        warnsoft: '#FBF1DC',
        // Redesign tokens
        forest: {
          DEFAULT: 'rgb(var(--kyr-accent) / <alpha-value>)',
          deep: 'rgb(var(--kyr-accent-hover) / <alpha-value>)',
        },
        flame: { DEFAULT: '#E4622E', hover: '#CE521F', soft: '#FBE7DC' },
        danger: { DEFAULT: '#D61F20', hover: '#B81719' },
        sage: '#5E7468',
        cloud: '#F3F4F6',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Lora', 'Georgia', 'serif'],
        heading: ['Lora', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      maxWidth: {
        content: '640px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(20,20,20,0.03), 0 1px 2px rgba(20,20,20,0.02)',
        lift: '0 4px 16px rgba(20,20,20,0.06)',
        fab: '0 6px 16px rgba(20,20,20,0.12)',
      },
      borderRadius: {
        xl2: '1rem',
        xl3: '1.5rem',
      },
    },
  },
  plugins: [],
}
