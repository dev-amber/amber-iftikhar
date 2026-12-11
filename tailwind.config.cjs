/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx,html}',
  ],

  darkMode: 'class',

  theme: {
    extend: {
      colors: {
        background: 'var(--background, #f4f1ea)',
        surface: 'var(--surface, #f4f1ea)',
        'surface-dim': 'var(--surface-dim, #dad5c9)',
        'surface-bright': 'var(--surface-bright, #f4f1ea)',

        'surface-container-lowest':
          'var(--surface-container-lowest, #f4f1ea)',
        'surface-container-low':
          'var(--surface-container-low, #f4f1ea)',
        'surface-container':
          'var(--surface-container, #f4f1ea)',
        'surface-container-high':
          'var(--surface-container-high, #dad5c9)',
        'surface-container-highest':
          'var(--surface-container-highest, #dad5c9)',

        'surface-variant':
          'var(--surface-variant, #dad5c9)',

        'on-background':
          'var(--on-background, #161616)',
        'on-surface':
          'var(--on-surface, #161616)',
        'on-surface-variant':
          'var(--on-surface-variant, #6b675e)',

        primary: 'var(--primary, #1f4d3a)',
        'on-primary':
          'var(--on-primary, #f4f1ea)',
        'primary-container':
          'var(--primary-container, #dad5c9)',
        'on-primary-container':
          'var(--on-primary-container, #1f4d3a)',

        'primary-fixed':
          'var(--primary-fixed, #dad5c9)',
        'primary-fixed-dim':
          'var(--primary-fixed-dim, #6b675e)',
        'on-primary-fixed':
          'var(--on-primary-fixed, #161616)',
        'on-primary-fixed-variant':
          'var(--on-primary-fixed-variant, #1f4d3a)',

        secondary:
          'var(--secondary, #1f4d3a)',
        'on-secondary':
          'var(--on-secondary, #f4f1ea)',
        'secondary-container':
          'var(--secondary-container, #dad5c9)',
        'on-secondary-container':
          'var(--on-secondary-container, #1f4d3a)',

        'secondary-fixed':
          'var(--secondary-fixed, #dad5c9)',
        'secondary-fixed-dim':
          'var(--secondary-fixed-dim, #6b675e)',
        'on-secondary-fixed':
          'var(--on-secondary-fixed, #161616)',
        'on-secondary-fixed-variant':
          'var(--on-secondary-fixed-variant, #1f4d3a)',

        tertiary:
          'var(--tertiary, #6b675e)',
        'on-tertiary':
          'var(--on-tertiary, #f4f1ea)',
        'tertiary-container':
          'var(--tertiary-container, #dad5c9)',
        'on-tertiary-container':
          'var(--on-tertiary-container, #161616)',

        'tertiary-fixed':
          'var(--tertiary-fixed, #dad5c9)',
        'tertiary-fixed-dim':
          'var(--tertiary-fixed-dim, #6b675e)',
        'on-tertiary-fixed':
          'var(--on-tertiary-fixed, #161616)',
        'on-tertiary-fixed-variant':
          'var(--on-tertiary-fixed-variant, #6b675e)',

        error:
          'var(--error, #1f4d3a)',
        'on-error':
          'var(--on-error, #f4f1ea)',
        'error-container':
          'var(--error-container, #dad5c9)',
        'on-error-container':
          'var(--on-error-container, #161616)',

        outline:
          'var(--outline, #6b675e)',
        'outline-variant':
          'var(--outline-variant, #dad5c9)',

        'inverse-surface':
          'var(--inverse-surface, #161616)',
        'inverse-on-surface':
          'var(--inverse-on-surface, #f4f1ea)',
        'inverse-primary':
          'var(--inverse-primary, #1f4d3a)',

        'surface-tint':
          'var(--surface-tint, #1f4d3a)',
      },

      spacing: {
        xs: '8px',
        sm: '16px',
        md: '24px',
        base: '8px',
        lg: '32px',
        xl: '48px',
        '2xl': '64px',
        '3xl': '80px',
        section: '96px',
        'max-width': '1100px',
      },

      maxWidth: {
        'max-width': '1100px',
      },

      fontFamily: {
        body: ['Inter', 'sans-serif'],
        display: ['Instrument Serif', 'serif'],
        mono: ['Inter', 'sans-serif'],

        'headline-lg': ['Instrument Serif', 'serif'],
        'headline-lg-mobile': ['Instrument Serif', 'serif'],
        'headline-md': ['Instrument Serif', 'serif'],
        'headline-sm': ['Instrument Serif', 'serif'],

        'body-md': ['Inter', 'sans-serif'],
        'body-lg': ['Inter', 'sans-serif'],

        'label-sm': ['Inter', 'sans-serif'],
        'label-md': ['Inter', 'sans-serif'],
      },

      fontSize: {
        'headline-lg': [
          '64px',
          {
            lineHeight: '1.2',
            letterSpacing: '-0.03em',
            fontWeight: '400',
          },
        ],

        display: [
          '96px',
          {
            lineHeight: '1.1',
            letterSpacing: '-0.03em',
            fontWeight: '400',
          },
        ],

        'headline-lg-mobile': [
          '48px',
          {
            lineHeight: '1.2',
            fontWeight: '400',
          },
        ],

        'headline-md': [
          '32px',
          {
            lineHeight: '1.4',
            fontWeight: '400',
          },
        ],

        'body-md': [
          '16px',
          {
            lineHeight: '1.6',
            fontWeight: '400',
          },
        ],

        'body-lg': [
          '18px',
          {
            lineHeight: '1.6',
            fontWeight: '400',
          },
        ],

        'label-sm': [
          '12px',
          {
            lineHeight: '1.2',
            fontWeight: '500',
          },
        ],

        'label-md': [
          '14px',
          {
            lineHeight: '1.2',
            letterSpacing: '0.05em',
            fontWeight: '500',
          },
        ],
      },

      borderRadius: {
        DEFAULT: '6px',
        sm: '4px',
        md: '6px',
        lg: '6px',
        xl: '8px',
        full: '9999px',
      },
    },
  },

  plugins: [],
};