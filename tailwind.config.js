/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: "#F47B25",
                dark: "#1F2937",
                light: "#F3F4F6",
                "primary-content": "#FFFFFF",
            },
            fontFamily: {
                outfit: ["Outfit_400Regular"],
                "outfit-medium": ["Outfit_500Medium"],
                "outfit-bold": ["Outfit_700Bold"],
            },
        },
    },
    plugins: [],
};
