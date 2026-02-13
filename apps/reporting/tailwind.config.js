/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/@tremor/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    transparent: 'transparent',
    current: 'currentColor',
    extend: {
      colors: {
        // ── App custom colors ──
        'dark-bg': '#0a0e17',
        'dark-card': '#111827',
        'dark-card-hover': '#1a2332',
        'dark-border': '#1f2937',
        'dark-text': '#e5e7eb',
        'dark-text-secondary': '#9ca3af',
        'dark-text-muted': '#6b7280',
        'fx-accent': '#3b82f6',
        'fx-buy': '#22c55e',
        'fx-sell': '#ef4444',
        'fx-swap': '#06b6d4',

        // ── Tremor light-mode tokens ──
        tremor: {
          brand: {
            faint: '#eff6ff',      // blue-50
            muted: '#bfdbfe',      // blue-200
            subtle: '#60a5fa',     // blue-400
            DEFAULT: '#3b82f6',    // blue-500
            emphasis: '#1d4ed8',   // blue-700
            inverted: '#ffffff',
          },
          background: {
            muted: '#f9fafb',      // gray-50
            subtle: '#f3f4f6',     // gray-100
            DEFAULT: '#ffffff',
            emphasis: '#374151',   // gray-700
          },
          border: {
            DEFAULT: '#e5e7eb',    // gray-200
          },
          ring: {
            DEFAULT: '#e5e7eb',    // gray-200
          },
          content: {
            subtle: '#9ca3af',     // gray-400
            DEFAULT: '#6b7280',    // gray-500
            emphasis: '#374151',   // gray-700
            strong: '#111827',     // gray-900
            inverted: '#ffffff',
          },
        },

        // ── Tremor dark-mode tokens ──
        'dark-tremor': {
          brand: {
            faint: '#0B1229',
            muted: '#172554',      // blue-950
            subtle: '#1e40af',     // blue-800
            DEFAULT: '#3b82f6',    // blue-500
            emphasis: '#60a5fa',   // blue-400
            inverted: '#030712',   // gray-950
          },
          background: {
            muted: '#131A2B',
            subtle: '#1f2937',     // gray-800
            DEFAULT: '#111827',    // gray-900
            emphasis: '#d1d5db',   // gray-300
          },
          border: {
            DEFAULT: '#1f2937',    // gray-800
          },
          ring: {
            DEFAULT: '#1f2937',    // gray-800
          },
          content: {
            subtle: '#4b5563',     // gray-600
            DEFAULT: '#9ca3af',    // gray-400
            emphasis: '#e5e7eb',   // gray-200
            strong: '#f9fafb',     // gray-50
            inverted: '#000000',
          },
        },
      },
      boxShadow: {
        // light
        'tremor-input': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'tremor-card': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        'tremor-dropdown': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        // dark
        'dark-tremor-input': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'dark-tremor-card': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        'dark-tremor-dropdown': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
      },
      borderRadius: {
        'tremor-small': '0.375rem',
        'tremor-default': '0.5rem',
        'tremor-full': '9999px',
      },
      fontSize: {
        'tremor-label': ['0.75rem', { lineHeight: '1rem' }],
        'tremor-default': ['0.875rem', { lineHeight: '1.25rem' }],
        'tremor-title': ['1.125rem', { lineHeight: '1.75rem' }],
        'tremor-metric': ['1.875rem', { lineHeight: '2.25rem' }],
      },
    },
  },
  safelist: [
    {
      pattern:
        /^(bg|text|border|ring|stroke|fill)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(50|100|200|300|400|500|600|700|800|900|950)$/,
      variants: ['hover', 'data-[selected]'],
    },
  ],
  plugins: [],
}
