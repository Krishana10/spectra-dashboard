module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#7c5cff',
        card: '#111418',
        muted: '#9aa3a8',
        glass: 'rgba(255,255,255,0.02)'
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem'
      },
      boxShadow: {
        'soft': '0 8px 30px rgba(2,6,23,0.6)'
      }
    }
  },
  plugins: [],
}
