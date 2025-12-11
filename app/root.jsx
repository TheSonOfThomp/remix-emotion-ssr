import {
  Links,
  Meta,
  Outlet,
  Scripts,
} from "@remix-run/react";

import { css } from '@leafygreen-ui/emotion'

export const meta = () => {
  return [
    { title: "Remix Test App" },
    { name: "description", content: "Welcome to Remix!" },
  ];
};

export default function App() {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          rel="icon"
          href="data:image/x-icon;base64,AA"
        />
        <Meta />
        <Links />
      </head>
      <body>
        <h1 className={css`
          color: hotpink;
        `}>Hello world!</h1>
        <Outlet />

        <Scripts />
      </body>
    </html>
  );
}
