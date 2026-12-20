"use client";
import { IconMoon, IconSun } from "./Icons";

export function ThemeToggle() {
  const toggle = () => {
    const dark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  };
  return (
    <button onClick={toggle} aria-label="Hell/Dunkel umschalten"
      className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:text-brand-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
      <IconSun className="hidden dark:block" />
      <IconMoon className="dark:hidden" />
    </button>
  );
}

// läuft vor dem ersten Render, sonst blitzt kurz das helle Theme auf
export const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}})()`;
