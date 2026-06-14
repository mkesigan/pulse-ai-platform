"use client";

import {
  Moon,
  Sun,
} from "lucide-react";

import {
  useTheme,
} from "next-themes";

import {
  useEffect,
  useState,
} from "react";

export default function ThemeToggle() {

  const {
    resolvedTheme,
    setTheme,
  } = useTheme();

  const [
    mounted,
    setMounted,
  ] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const isDark =
    resolvedTheme === "dark";

  return (

    <button

      onClick={() =>
        setTheme(
          isDark
            ? "light"
            : "dark"
        )
      }

      aria-label="Toggle Theme"

      className="
      p-2
      rounded-xl
      border
      border-slate-200
      dark:border-slate-700
      bg-white
      dark:bg-slate-800
      text-slate-700
      dark:text-slate-200
      hover:bg-slate-100
      dark:hover:bg-slate-700
      transition-all
      duration-200
      shadow-sm
      "

    >

      {
        isDark
        ? <Sun size={20} />
        : <Moon size={20} />
      }

    </button>

  );

}