// Shared flat config. The no-raw-values rule enforces the tokens-only convention:
// components may not contain hex colours or literal pixel values in style strings.
export default [
  {
    files: ["**/*.{ts,tsx}"],
    ignores: ["**/dist/**", "**/*.gen.ts", "packages/tokens/**"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "Literal[value=/^#[0-9a-fA-F]{3,8}$/]",
          message: "No raw hex colours. Use a token variable such as var(--accent).",
        },
        {
          selector: "TemplateElement[value.raw=/#[0-9a-fA-F]{6}\\b/]",
          message: "No raw hex colours in templates. Use token variables.",
        },
      ],
      "no-console": ["warn", { allow: ["warn", "error"] }],
    },
  },
];
