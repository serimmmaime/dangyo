/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./App.{js,jsx,ts,tsx}",
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                avocado: '#7BA888',
                'avocado-2': '#C2D1A4',
                avocadoLight: '#D6DBAE',
                'secondary-200': '#C1DCAF',
                yogurt: '#FFF3D9',
                'yogurt-2': '#FFFAF0',
                mint: '#AFDCD3',
                
                white: '#FFFFFF',
                black: '#000000',
                gray: '#8E8E93',
                'gray-4': '#D1D1D6',
                'gray-6': '#F2F2F7',
                'gray-500': '#6A7282',
                'gray-600': '#4A5565',
                grayHyphen: '#606060',
                lightGray: '#FAFAFA',
                red: '#FF3B30',
                redLight: '#FF6E6E',
                orange: '#FF9500',
                pink: '#FF2D55',
                brown: '#A2845E',
                carbs: '#C2D1A4',
                sugar: '#D4DD46',
                protein: '#81A969',
                fat: '#6D7D4F',
                calorie: '#FFF1D6',

                backgroundGray: '#F2F2F7',
            },
            fontFamily: {
                'paperlogy': ['"Paperlogy-4Regular"'],
                'paperlogy-semibold': ['"Paperlogy-6SemiBold"'],
                'pretendard': ['"PretendardVariable"'],
            },
        },
    },
    plugins: [],
};