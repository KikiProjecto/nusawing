module.exports = {
  content: ['./index.html', './project.js', './assets/locale.js', './assets/aircraft-viewer.js'],
  theme: {
    extend: {
      fontFamily: { sans: ['Geist', 'Inter', 'system-ui', 'Segoe UI', 'sans-serif'] },
      colors: {
        charcoal: { 700: '#E5E0D7', 800: '#353B35', 900: '#202522' },
        tealbrand: { DEFAULT: '#BD3F38', dark: '#A92F2B', light: '#F4E6E1' },
        coral: { DEFAULT: '#BD3F38', dark: '#A92F2B', light: '#F4E6E1' },
        surface: '#F7F5F1'
      }
    }
  },
  plugins: []
};
