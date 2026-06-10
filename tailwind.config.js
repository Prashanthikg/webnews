/** @type {import('tailwindcss').Config} */
// Editorial design tokens for webnews.in exposed as Tailwind theme values.
// (The full component styles live in src/styles/editorial.css, authored against
//  the same CSS variables so utilities and component classes stay in sync.)
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'var(--paper)',
        'paper-2': 'var(--paper-2)',
        ink: 'var(--ink)',
        'ink-soft': 'var(--ink-soft)',
        'ink-faint': 'var(--ink-faint)',
        rule: 'var(--rule)',
        'rule-strong': 'var(--rule-strong)',
        accent: 'var(--accent)',
        'accent-deep': 'var(--accent-deep)',
      },
      fontFamily: {
        serif: ['Newsreader', 'Noto Serif Kannada', 'Georgia', 'serif'],
        sans: ['IBM Plex Sans', 'Noto Sans Kannada', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'Noto Sans Kannada', 'ui-monospace', 'monospace'],
      },
      maxWidth: { wrap: '1280px' },
    },
  },
  plugins: [],
};
