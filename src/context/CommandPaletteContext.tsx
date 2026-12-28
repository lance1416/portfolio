import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import { useTerminal } from '@/context/TerminalContext';

const CommandPaletteContext = createContext<
  { isOpen: boolean; open: () => void; close: () => void } | undefined
>(undefined);

/** The search dialog's state, and its ⌘K / Ctrl+K shortcut. */
export function CommandPaletteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const { isTerminal } = useTerminal();

  useEffect(() => {
    // The terminal replaces the page, dialog included.
    if (isTerminal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 'k' || !(e.metaKey || e.ctrlKey)) return;
      e.preventDefault();
      setIsOpen((prev) => !prev);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isTerminal]);

  return (
    <CommandPaletteContext.Provider
      value={{
        isOpen,
        open: () => setIsOpen(true),
        close: () => setIsOpen(false),
      }}
    >
      {children}
    </CommandPaletteContext.Provider>
  );
}

export function useCommandPalette() {
  const context = useContext(CommandPaletteContext);
  if (context === undefined)
    throw new Error(
      'useCommandPalette must be used within a CommandPaletteProvider',
    );
  return context;
}
