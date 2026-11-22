import { ScrollViewStyleReset } from 'expo-router/html';
import React from 'react';

/**
 * Web-only HTML shell. Makes the browser build behave like an installed app:
 * no page scroll / bounce, no text-selection on chrome, no tap flash, installable (PWA), safe-area aware.
 */
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <title>Meemos</title>
        <meta name="description" content="Theatre, film and performing arts, in one place." />
        <meta name="theme-color" content="#211C20" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="Meemos" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/meemos-favicon.png" />
        <link rel="apple-touch-icon" href="/meemos-favicon.png" />
        <ScrollViewStyleReset />
        <style dangerouslySetInnerHTML={{ __html: css }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

const css = `
html, body { height: 100%; overflow: hidden; overscroll-behavior: none; background: #211C20; }
body {
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
  touch-action: manipulation;
}
#root { height: 100%; }
/* UI chrome is not selectable; inputs and Text marked "selectable" still are */
* { -webkit-user-select: none; user-select: none; }
input, textarea, [contenteditable] { -webkit-user-select: text; user-select: text; }
img { -webkit-user-drag: none; user-drag: none; }
*:focus:not(:focus-visible) { outline: none; }
/* slim, themed scrollbars (desktop) */
* { scrollbar-width: thin; scrollbar-color: #DCD3C8 transparent; }
*::-webkit-scrollbar { width: 8px; height: 8px; }
*::-webkit-scrollbar-thumb { background: #DCD3C8; border-radius: 8px; }
*::-webkit-scrollbar-track { background: transparent; }
/* smooth, non-janky transitions for hover/press */
[role="button"], [role="link"], [role="tab"] { transition: background-color .15s ease, opacity .15s ease; }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
`;
