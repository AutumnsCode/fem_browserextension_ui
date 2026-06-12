import { Listener, ThemeSnapshot, type Theme } from "../types";

let currentTheme: Theme = "light"
let isMounted = false
const listeners = new Set<Listener>()


const SERVER_SNAPSHOT: ThemeSnapshot = {
  theme: "light" as Theme,
  mounted: false,
};

const CLIENT_SNAPSHOT: ThemeSnapshot = {
  theme: currentTheme,
  mounted: isMounted,
};


export function getServerSnapshot():ThemeSnapshot {
  return SERVER_SNAPSHOT
}

export function getSnapshot(): ThemeSnapshot{
  return CLIENT_SNAPSHOT
}

export function subscribe(listener: Listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function setTheme(theme: Theme) {
  currentTheme = theme

  document.documentElement.classList.toggle("dark", theme === "dark")
  localStorage.setItem("theme", theme)
  listeners.forEach((l) =>l())
}

export function initTheme() {
  const saved = localStorage.getItem("theme") as Theme | null

  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches

  const initial = saved ?? (systemDark ? "dark" : "light")
  
  setTheme(initial)

  isMounted = true

  listeners.forEach((l) => l())
}