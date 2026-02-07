/** @type {import('tailwindcss').Config} */
const defaultTheme = require('tailwindcss/defaultTheme')
module.exports = {
    important: true,
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
        "./node_modules/flowbite/**/*.{js,jsx,ts,tsx}"

    ],
    safelist: [{
        pattern: /px-./,
    }],
    theme: {

        extend: {
            fontFamily: {
                'america': ['GT America', ...defaultTheme.fontFamily.sans],
            },
            padding: {
                '50px': '50px',
            }

        },
    },
    plugins: [
        require('@tailwindcss/aspect-ratio'),
        require('flowbite/plugin')

    ],
}