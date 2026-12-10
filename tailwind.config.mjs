/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        dobetr: {
          dark:       '#1E1E1E',
          red:        '#900704',
          blue:       '#71BEDC',
          'blue-light': '#97CDE3',
          'blue-pale':  '#D2E6ED',
          'bg-light':   '#F4F4F4',
          'bg-mid':     '#E8E8E8',
          'slate':      '#32464E',
          'text-muted': '#666666',
        },
      },
    },
  },
  plugins: [],
};
