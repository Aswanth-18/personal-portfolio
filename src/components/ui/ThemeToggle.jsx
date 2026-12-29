import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { cn } from '../../utils/cn';

/**
 * Clean circular icon-only theme toggle with accessible labels.
 */
export function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      data-cursor="interactive"
      className={cn(
        'glass-icon-btn h-9 w-9 rounded-full cursor-pointer select-none',
        className
      )}
    >
      {isDark ? (
        <Sun className="h-[17px] w-[17px]" strokeWidth={1.8} aria-hidden="true" />
      ) : (
        <Moon className="h-[17px] w-[17px]" strokeWidth={1.8} aria-hidden="true" />
      )}
    </button>
  );
}
