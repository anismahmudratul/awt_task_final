"use client";

import { useEffect, useState } from "react";
import Button from "./Button";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const shouldBeDark = saved === "dark";
    document.documentElement.classList.toggle("dark", shouldBeDark);
    setIsDark(shouldBeDark);
  }, []);

  function handleToggle() {
    const nextDark = !isDark;
    document.documentElement.classList.toggle("dark", nextDark);
    localStorage.setItem("theme", nextDark ? "dark" : "light");
    setIsDark(nextDark);
  }

  return (
    <Button
      variant="secondary"
      onClick={handleToggle}
      aria-label="Toggle dark mode"
      className="px-3 py-1.5 text-xs"
    >
      {isDark ? "Light" : "Dark"}
    </Button>
  );
}
