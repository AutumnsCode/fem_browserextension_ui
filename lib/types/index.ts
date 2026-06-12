export type Theme = "light" | "dark"

export type ThemeContextValue = {
  theme: Theme
  mounted: boolean
  setTheme: (t: Theme) => void
  toggleTheme: () => void
  
}

export type Listener = () => void

export type ThemeSnapshot = {
  theme: Theme
  mounted: boolean
}