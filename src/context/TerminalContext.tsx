import { createContext, type ReactNode, useContext, useState } from 'react';

const TerminalContext = createContext<
  | {
      isTerminal: boolean;
      openTerminal: () => void;
      closeTerminal: () => void;
    }
  | undefined
>(undefined);

/** Whether the site is showing as a terminal instead of pages. */
export function TerminalProvider({ children }: { children: ReactNode }) {
  const [isTerminal, setIsTerminal] = useState(false);
  return (
    <TerminalContext.Provider
      value={{
        isTerminal,
        openTerminal: () => setIsTerminal(true),
        closeTerminal: () => setIsTerminal(false),
      }}
    >
      {children}
    </TerminalContext.Provider>
  );
}

export function useTerminal() {
  const context = useContext(TerminalContext);
  if (context === undefined)
    throw new Error('useTerminal must be used within a TerminalProvider');
  return context;
}
