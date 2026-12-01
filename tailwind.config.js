module.exports = {
  content: ["./machine-investigator.html", "./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  safelist: [
    'backdrop-blur-sm',
    'backdrop-blur-md',
    'backdrop-blur-lg',
  ],
  theme: {
    extend: {
      fontFamily: {
        jetbrains: ["'JetBrains Mono'", "monospace"],
      },
      backgroundSize: {
        'gradient-flow': '400% 100%',
      },
      animation: {
        'gradient-flow': 'gradient-flow 10s linear infinite',
        fadeIn: 'fadeIn 1s ease-out forwards', 
        'bounce-dot': 'bounceDot 0.6s ease-in-out infinite',
        'gradient-x': 'gradient-x 5s ease infinite',
        typing: 'typing 3.5s steps(8, end) forwards, blink 0.9s step-end infinite',
      },
      keyframes: {
        typing: {
          'from': { width: '0' },
          'to': { width: '50%' },
        },
        blink: {
          '50%': { borderColor: 'transparent' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        bounceDot: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-0.25rem)' },
        }
      },
    },
  },
  plugins: [],
};
