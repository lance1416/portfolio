import jetbrainsMono from '@fontsource-variable/jetbrains-mono/wght.css?url';
import overpassFont from '@fontsource-variable/overpass/files/overpass-latin-wght-normal.woff2?url';
import type { ReactNode } from 'react';
import {
  Links,
  type LinksFunction,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from 'react-router';
import { CommandPaletteProvider } from '@/context/CommandPaletteContext';
import { TerminalProvider } from '@/context/TerminalContext';
import { THEME_SCRIPT, ThemeProvider } from '@/context/ThemeContext';

import '@fontsource-variable/overpass/wght.css';
import '@/index.css';

export const links: LinksFunction = () => [
  { rel: 'icon', type: 'image/png', href: '/favicon.png' },
  { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
  {
    rel: 'preload',
    as: 'font',
    type: 'font/woff2',
    href: overpassFont,
    crossOrigin: 'anonymous',
  },
  // Only declares the font; browsers fetch it when code or the terminal shows.
  { rel: 'stylesheet', href: jetbrainsMono },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    // The theme script sets the class before React hydrates.
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: a constant from this repo */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <Meta />
        <Links />
      </head>
      <body>
        <ThemeProvider>
          <TerminalProvider>
            <CommandPaletteProvider>{children}</CommandPaletteProvider>
          </TerminalProvider>
        </ThemeProvider>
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
