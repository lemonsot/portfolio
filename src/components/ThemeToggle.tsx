import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../ThemeContext';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-8 left-8 z-[100] p-3 rounded-full bg-[var(--bg-card)] backdrop-blur-md border border-[var(--border-subtle)] text-[var(--text-primary)] hover:scale-105 hover:border-[var(--accent-primary)] transition-all shadow-sm group"
      aria-label="Toggle Dark Mode"
    >
      {theme === 'light' ? (
        <Moon size={18} className="group-hover:text-[var(--accent-primary)] transition-colors" />
      ) : (
        <Sun size={18} className="group-hover:text-[var(--accent-primary)] transition-colors" />
      )}
    </button>
  );
};
