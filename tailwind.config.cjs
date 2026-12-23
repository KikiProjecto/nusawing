module.exports = {
  content: ['./index.html', './project.js', './assets/locale.js', './assets/discovery.js', './assets/profile.js'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        charcoal: { 700: '#D9DCD1', 800: '#28382F', 900: '#202A26' },
        tealbrand: { DEFAULT: '#AD3C2B', dark: '#8D2E20', light: '#FAE8E2' },
        coral: { DEFAULT: '#AD3C2B', dark: '#8D2E20', light: '#FAE8E2' },
        surface: '#FFFCF6',
        nusa: {
          red: '#AD3C2B',
          deep: '#8D2E20',
          darker: '#702619',
          soft: '#FAE8E2',
          tint: '#E7E8DC',
          canvas: '#FFFCF6',
          ink: '#202A26',
          muted: '#5B625B',
          line: '#D9DCD1',
        },
      }
    }
  },
  plugins: []
};
