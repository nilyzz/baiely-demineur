module.exports = {
    content: ['./index.html', './baiely_demineur.js'],
    darkMode: 'class',
    theme: {
        extend: {
            keyframes: {
                menuSlideIn: {
                    '0%': { opacity: '0', transform: 'translateX(-30px) scale(0.98)' },
                    '100%': { opacity: '1', transform: 'translateX(0) scale(1)' }
                },
                popIn: {
                    '0%': { opacity: '0', transform: 'scale(0.92) translateY(12px)' },
                    '100%': { opacity: '1', transform: 'scale(1) translateY(0)' }
                }
            },
            animation: {
                'menu-slide': 'menuSlideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                'pop-in': 'popIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards'
            }
        }
    },
    plugins: []
};
