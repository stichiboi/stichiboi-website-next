import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

// eslint-config-next 16 also enables the React Compiler rules.
// The project doesn't use the compiler, so only the two classic hooks rules stay on (see below).
const compilerRulesOff = Object.fromEntries(
  nextCoreWebVitals
    .flatMap(({ rules }) => Object.keys(rules ?? {}))
    .filter(name => name.startsWith("react-hooks/"))
    .map(name => [name, "off"])
);

const config = [
  ...nextCoreWebVitals,
  {
    files: ["**/*.{js,jsx,mjs,ts,tsx}"],
    rules: {
      ...compilerRulesOff,
      "indent": ["error", 2],
      "react/jsx-uses-vars": "error",
      "react/jsx-uses-react": "error",
      "react/prop-types": "off",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn"
    }
  }
];

export default config;
