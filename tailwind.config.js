/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(210, 40%, 45%)",
        accent: "hsl(160, 70%, 50%)",
        bg: "hsl(210, 40%, 98%)",
        surface: "hsl(0, 0%, 100%)",
        'text-primary': "hsl(210, 40%, 15%)",
        'text-secondary': "hsl(210, 40%, 45%)",
        border: "hsl(214.3, 31.8%, 91.4%)",
        input: "hsl(214.3, 31.8%, 91.4%)",
        ring: "hsl(210, 40%, 45%)",
        background: "hsl(0, 0%, 100%)",
        foreground: "hsl(222.2, 84%, 4.9%)",
        muted: "hsl(210, 40%, 98%)",
        'muted-foreground': "hsl(215.4, 16.3%, 46.9%)",
        popover: "hsl(0, 0%, 100%)",
        'popover-foreground': "hsl(222.2, 84%, 4.9%)",
        card: "hsl(0, 0%, 100%)",
        'card-foreground': "hsl(222.2, 84%, 4.9%)",
        destructive: "hsl(0, 84.2%, 60.2%)",
        'destructive-foreground': "hsl(210, 40%, 98%)",
        secondary: "hsl(210, 40%, 96%)",
        'secondary-foreground': "hsl(222.2, 84%, 4.9%)",
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        'full': '9999px'
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px'
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 70%, 0.08)',
        'modal': '0 18px 48px hsla(0, 0%, 70%, 0.24)'
      },
      animation: {
        'fade-in': 'fadeIn 200ms cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-in': 'slideIn 300ms cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}