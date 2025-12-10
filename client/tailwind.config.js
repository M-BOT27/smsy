/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                neon: {
                    purple: '#b02bf1',
                    pink: '#f12b8c',
                    violet: '#7c2bf1',
                    glow: '#d92bf1'
                },
                surface: {
                    dark: '#05030a',
                    card: '#0f0a18',
                    lighter: '#1a1128'
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            animation: {
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            }
        },
    },
    plugins: [],
}
