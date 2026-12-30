import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#2F4454]/20 bg-white/75 text-[#1C3334] transition hover:border-rosebrand/60 hover:text-rosebrand focus:outline-none focus-visible:ring-2 focus-visible:ring-rosebrand dark:border-white/15 dark:bg-[#2F4454]/55 dark:text-white dark:hover:border-rosebrand/70 dark:hover:text-rosebrand ${className}`}
    >
      {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
