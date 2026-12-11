import React from "react";
import Link from "next/link";
import { bebasNeue, inter, spaceGrotesk } from "@/lib/fonts";
import "./globals.css";

export default function RootNotFound() {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${bebasNeue.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col items-center justify-center bg-background px-5 text-center font-sans text-foreground">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          404
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-md text-sm font-light text-muted-foreground">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center rounded-full bg-inverse-bg px-6 py-3 text-sm font-semibold text-inverse-fg transition-opacity hover:opacity-85"
        >
          Back to home
        </Link>
      </body>
    </html>
  );
}
