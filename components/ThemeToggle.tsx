"use client"

import { useThemeContext } from "@/lib/theme/ThemeProvider"
import Image from "next/image"
import SunIcon from "@/app/assets/images/icon-sun.svg"
import MoonIcon from "@/app/assets/images/icon-moon.svg"

export const ThemeToggle = () => {
  const {theme, toggleTheme} = useThemeContext()
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="relative size-12.5 rounded-2.5 bg-toggle-btn grid place-content-center overflow-hidden outline-0 outline-transparent transition-all duration-300 ease-in-out outline-offset-2 focus:outline-outline-border focus:outline-2 "
    >
      <Image
        src={SunIcon.src}
        alt="" width={19}
        height={19}
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 transition-transform duration-300 ease-in-out ${theme === "dark" ? "-translate-y-1/2 opacity-100" : "transition-y-20 opacity-0"}`}
      />
      <Image
        src={MoonIcon.src}
        alt="" width={19}
        height={19}
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 transition-transform duration-300 ease-in-out ${theme === "dark" ? "-translate-y-20 opacity-0" : "-translate-y-1/2 opacity-100"}`}
      />
    </button>
  )
}
