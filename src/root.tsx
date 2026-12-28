import playfair from '@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2?url';
import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router';
import { CommandPaletteProvider } from '@/context/CommandPaletteContext';
import { TerminalProvider } from '@/context/TerminalContext';
import { THEME_SCRIPT, ThemeProvider } from '@/context/ThemeContext';

import '@fontsource-variable/inter/opsz.css';
import '@fontsource-variable/playfair-display/wght.css';
import '@fontsource-variable/playfair-display/wght-italic.css';
import '@fontsource-variable/jetbrains-mono/wght.css';
import '@/index.css';

export const links = () => [
  { rel: 'icon', type: 'image/png', href: '/favicon.png' },
  { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
  {
    rel: 'preload',
    as: 'font',
    type: 'font/woff2',
    href: playfair,
    crossOrigin: 'anonymous',
  },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    // The theme script sets the class before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: a constant from this repo */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <Meta />
        <Links />
        {/* Motion prerenders entrances at opacity 0; show them without JS. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <MotionConfig reducedMotion="user">
          <ThemeProvider>
            <TerminalProvider>
              <CommandPaletteProvider>{children}</CommandPaletteProvider>
            </TerminalProvider>
          </ThemeProvider>
        </MotionConfig>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return <Outlet />;
}

export { default as ErrorBoundary } from '@/pages/ErrorPage';
