"use client"

import { createContext, useContext, useEffect, useSyncExternalStore } from 'react'
import { getServerSnapshot, getSnapshot, initTheme, setTheme, subscribe } from './theme-store'
import { ThemeContextValue } from '../types'

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

type Props = {
  children: React.ReactNode
}
export const ThemeProvider = ({ children }: Props) => {
  const { theme, mounted } = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  
  useEffect(() => {
    initTheme()
  }, [])

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark": "light")
  }

  return ( 
    <ThemeContext.Provider value={{ theme, mounted, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const  useThemeContext= () => {
  const ctx = useContext(ThemeContext)
  if(!ctx) throw new Error("useThemeContext must be used inside <ThemeProvider>")
  return ctx
}
