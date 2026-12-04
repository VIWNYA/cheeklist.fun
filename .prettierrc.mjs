// .prettierrc.mjs
/** @type {import("prettier").Config} */
export default {
    trailingComma: "none",
    tabWidth: 4,
    semi: true,
    singleQuote: false,
    plugins: ["prettier-plugin-astro"],
    overrides: [
        {
            files: "*.astro",
            options: {
                parser: "astro"
            }
        }
    ]
};
