/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./App.{js,jsx,ts,tsx}",
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                'paperlogy': ['"Paperlogy-4Regular"'],
                'paperlogy-semibold': ['"Paperlogy-6SemiBold"'],
                'pretendard': ['"PretendardVariable"'],
            },
        },
    },
    plugins: [],
};