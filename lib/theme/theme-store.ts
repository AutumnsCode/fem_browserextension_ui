import { Listener, Theme, ThemeSnapshot } from "../types";


const listeners = new Set<Listener>();

const SERVER_SNAPSHOT: ThemeSnapshot = {
  theme: "light",
  mounted: false,
};

let clientSnapshot: ThemeSnapshot = {
  theme: "light",
  mounted: false,
};

export function getServerSnapshot(): ThemeSnapshot {
  return SERVER_SNAPSHOT;
}

export function getSnapshot(): ThemeSnapshot {
  return clientSnapshot;
}

export function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setTheme(theme: Theme) {
  clientSnapshot = { ...clientSnapshot, theme };

  document.documentElement.classList.toggle("dark", theme === "dark");
  localStorage.setItem("theme", theme);

  listeners.forEach((l) => l());
}

export function initTheme() {
  const saved = localStorage.getItem("theme") as Theme | null;
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  const initial = saved ?? (systemDark ? "dark" : "light");

  clientSnapshot = { theme: initial, mounted: true };
  document.documentElement.classList.toggle("dark", initial === "dark");
  localStorage.setItem("theme", initial);

  listeners.forEach((l) => l());
}