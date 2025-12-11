import React, { startTransition } from "react";
import { RemixBrowser } from "@remix-run/react";
import { hydrateRoot } from "react-dom/client";
import { CacheProvider } from "@emotion/react";
import { cache, hydrate } from "@leafygreen-ui/emotion";

const emotionStyles = document.querySelectorAll('style[data-emotion]');
if (emotionStyles.length > 0) {
  const emotionStyle = emotionStyles[0] as HTMLStyleElement;
  const emotionData = emotionStyle.getAttribute('data-emotion');
  if (emotionData) {
    const ids = emotionData.split(' ').slice(1);
    hydrate(ids);
  }
}

startTransition(() => {
  hydrateRoot(
    document,
    <CacheProvider value={cache}>
      <RemixBrowser />
    </CacheProvider>
  );
});
