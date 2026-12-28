import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { readStored, writeStored } from '@/utils/storage';

type Theme = 'dark' | 'light' | 'system';

const STORAGE_KEY = 'portfolio-ui-theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';

/** Runs in <head> before first paint, so a prerendered page never flashes the wrong theme. */
export const THEME_SCRIPT = `(()=>{let t;try{t=localStorage.getItem('${STORAGE_KEY}')}catch{}const d=t==='dark'||(t!=='light'&&matchMedia('${DARK_QUERY}').matches);document.documentElement.classList.add(d?'dark':'light')})()`;

const ThemeContext = createContext<
  | {
      isDark: boolean;
      setTheme: (theme: Theme) => void;
      toggleTheme: () => void;
    }
  | undefined
>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // 'system' until the stored choice is read after hydration.
  const [theme, setThemeState] = useState<Theme | null>(null);
  const systemDark = useMediaQuery(DARK_QUERY);
  const isDark = theme === 'dark' || (theme !== 'light' && systemDark);

  useEffect(() => {
    const saved = readStored(STORAGE_KEY);
    setThemeState(saved === 'dark' || saved === 'light' ? saved : 'system');
  }, []);

  useEffect(() => {
    if (theme === null) return; // the head script has already set the class
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.classList.toggle('light', !isDark);
  }, [theme, isDark]);

  const setTheme = (next: Theme) => {
    writeStored(STORAGE_KEY, next);
    setThemeState(next);
  };
  const toggleTheme = () => setTheme(isDark ? 'light' : 'dark');

  return (
    <ThemeContext.Provider value={{ isDark, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined)
    throw new Error('useTheme must be used within a ThemeProvider');
  return context;
}
