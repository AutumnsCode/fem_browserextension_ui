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

export type ExtensionsType = {
  logo: string,
  name: string,
  description: string,
  isActive: boolean
}

export type filterOption = "all" | "active" | "inactive"