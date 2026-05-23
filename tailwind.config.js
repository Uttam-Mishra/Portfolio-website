export default {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        void: '#040510',
        ink: '#080b1b',
        cyan: '#1de7ff',
        violet: '#9b5cff',
        magenta: '#ff3df2',
      },
      boxShadow: {
        neon: '0 0 36px rgba(29, 231, 255, 0.34), 0 0 90px rgba(155, 92, 255, 0.22)',
        panel: 'inset 0 1px 0 rgba(255,255,255,0.12), 0 24px 80px rgba(0,0,0,0.44)',
      },
    },
  },
  plugins: [],
};
