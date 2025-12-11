import React from 'react';
import type { EntryContext } from "@remix-run/node";
import { RemixServer } from "@remix-run/react";
import { renderToPipeableStream } from "react-dom/server";
import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable } from "@remix-run/node";
import { CacheProvider } from "@emotion/react";
import { cache, extractCritical } from "@leafygreen-ui/emotion";

const ABORT_DELAY = 5_000;

export default function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  remixContext: EntryContext
) {
  return new Promise<Response>((resolve, reject) => {
    let statusCode = responseStatusCode;
    const chunks: Buffer[] = [];

    const { pipe, abort } = renderToPipeableStream(
      <CacheProvider value={cache}>
        <RemixServer context={remixContext} url={request.url} />
      </CacheProvider>
    );

    const collectStream = new PassThrough();
    collectStream.on("data", (chunk) => {
      chunks.push(chunk);
    });

    collectStream.on("end", () => {
      const html = Buffer.concat(chunks).toString("utf-8");
      const { css, ids } = extractCritical(html);
      const emotionStyleTag = `<style data-emotion="css ${ids.join(" ")}">${css}</style>`;
      const htmlWithStyles = html.replace("</head>", `${emotionStyleTag}</head>`);

      const body = new PassThrough();
      const stream = createReadableStreamFromReadable(body);

      responseHeaders.set("Content-Type", "text/html");
      resolve(
        new Response(stream, {
          headers: responseHeaders,
          status: statusCode,
        })
      );

      body.write(htmlWithStyles);
      body.end();
    });

    pipe(collectStream);
    setTimeout(abort, ABORT_DELAY);
  });
}

