/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["'DM Sans'","sans-serif"], display: ["'DM Sans'","sans-serif"] },
      colors: {
        brand: { 50:"#eff6ff",100:"#dbeafe",200:"#bfdbfe",400:"#60a5fa",500:"#3b82f6",600:"#2563eb",700:"#1d4ed8",800:"#1e40af",900:"#1e3a8a" },
        accent: { 400:"#fbbf24",500:"#f59e0b" }
      },
      maxWidth: { container:"1440px" },
      animation: {
        "fade-in":"fadeIn 0.4s ease",
        "slide-up":"slideUp 0.4s ease",
        "shimmer":"shimmer 1.6s ease-in-out infinite"
      },
      keyframes: {
        fadeIn:{"0%":{opacity:0},"100%":{opacity:1}},
        slideUp:{"0%":{opacity:0,transform:"translateY(12px)"},"100%":{opacity:1,transform:"translateY(0)"}},
        shimmer:{"0%":{"background-position":"200% 0"},"100%":{"background-position":"-200% 0"}}
      }
    }
  },
  plugins: []
};
