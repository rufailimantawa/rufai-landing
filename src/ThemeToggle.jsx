import { theme, setTheme } from "./theme.js";

const options = [
  {
    value: "light",
    label: "Light",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="size-4">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    ),
  },
  {
    value: "system",
    label: "System",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </svg>
    ),
  },
  {
    value: "dark",
    label: "Dark",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    ),
  },
];

export default function ThemeToggle() {
  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      class="inline-flex rounded-full border border-stone-200 bg-white p-1 dark:border-neutral-800 dark:bg-neutral-900"
    >
      {options.map((o) => (
          <button
            type="button"
            role="radio"
            aria-checked={theme() === o.value ? "true" : "false"}
            aria-label={o.label}
            title={o.label}
            onClick={() => setTheme(o.value)}
            class={[
              "flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors",
              theme() === o.value
                ? "bg-blue-600 text-white dark:bg-blue-400 dark:text-neutral-950"
                : "text-stone-500 hover:text-stone-900 dark:text-neutral-400 dark:hover:text-stone-100",
            ]}
          >
            {o.icon}
          </button>
        ))}
    </div>
  );
}
