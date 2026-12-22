import { defineConfig } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import unusedImports from "eslint-plugin-unused-imports";

export default defineConfig([
    ...nextVitals,
    {
        plugins: {
            "unused-imports": unusedImports,
        },

        rules: {
            "unused-imports/no-unused-imports": "error",
            // eslint-config-next 16 adds these React Compiler rules. The code is older than the rules.
            "react-hooks/set-state-in-effect": "warn",
            "react-hooks/immutability": "warn",
        },
    },
    {
        ignores: [".next/**/*"],
    },
]);
