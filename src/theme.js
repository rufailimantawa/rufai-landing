import { createSignal } from "solid-js";

const KEY = "theme"; // "light" | "dark" | "system"
const mq = window.matchMedia("(prefers-color-scheme: dark)");

function read() {
  try {
    const v = localStorage.getItem(KEY);
    if (v === "light" || v === "dark" || v === "system") return v;
  } catch {}
  return "system";
}

function apply(mode) {
  const dark = mode === "dark" || (mode === "system" && mq.matches);
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.style.colorScheme = dark ? "dark" : "light";
}

const [theme, setThemeSignal] = createSignal(read());

export { theme };

export function setTheme(mode) {
  setThemeSignal(mode);
  try {
    if (mode === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, mode);
  } catch {}
  apply(mode);
}

// Follow OS changes while in "system" mode
mq.addEventListener("change", () => {
  if (theme() === "system") apply("system");
});

apply(theme());
