import type { Config } from "tailwindcss"

const scale = (name: string) => ({
  50: `var(--markv-${name}-50)`,
  100: `var(--markv-${name}-100)`,
  200: `var(--markv-${name}-200)`,
  300: `var(--markv-${name}-300)`,
  400: `var(--markv-${name}-400)`,
  500: `var(--markv-${name}-500)`,
  600: `var(--markv-${name}-600)`,
  700: `var(--markv-${name}-700)`,
  800: `var(--markv-${name}-800)`,
  900: `var(--markv-${name}-900)`,
})

// PM-41 (dark contraste): degraus 'soft' semânticos para superfícies de aviso
// (badge/alert/chip). Invertem sozinhos no [data-theme="dark"] — separados da
// escala numérica, que não inverte (ex.: bg-primary-700 continua CTA verde).
const softScale = (name: string) => ({
  ...scale(name),
  soft: `var(--markv-${name}-soft)`,
  "soft-fg": `var(--markv-${name}-soft-fg)`,
  "soft-border": `var(--markv-${name}-soft-border)`,
  // accent: texto/ícone de status solto na página; clareia no dark.
  accent: `var(--markv-${name}-accent)`,
})

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        markv: {
          primary: softScale("primary"),
          secondary: softScale("secondary"),
          success: softScale("success"),
          warning: softScale("warning"),
          danger: softScale("danger"),
          neutral: scale("neutral"),
          surface: scale("surface"),
          text: scale("text"),
          dark: scale("dark"),
        },
      },
    },
  },
}

export default config
