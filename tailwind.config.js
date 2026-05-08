export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#061021',
        charcoal: '#0f172a',
        beige: '#d8c3a5',
        sand: '#bca78b',
        cyan: '#22d3ee',
        aqua: '#38bdf8',
        'glass-surface': 'rgba(255,255,255,0.08)',
        'glass-border': 'rgba(255,255,255,0.14)',
      },
      boxShadow: {
        glass: '0 24px 80px rgba(5, 15, 35, 0.45)',
        glow: '0 0 40px rgba(34, 211, 238, 0.18)',
      },
      backgroundImage: {
        'frosted-grid': 'radial-gradient(circle at top left, rgba(34, 211, 238, 0.14), transparent 32%), radial-gradient(circle at bottom right, rgba(216, 195, 165, 0.12), transparent 28%)',
      },
    },
  },
  plugins: [],
}
