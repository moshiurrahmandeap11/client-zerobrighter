"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function Footer() {
  const tNav = useTranslations("nav");
  const tFooter = useTranslations("footer");

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto w-full px-5 py-14 sm:px-8 lg:w-9/12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link
              href="/"
              aria-label={tNav("brand")}
              className="inline-flex items-center transition-opacity hover:opacity-75"
            >
              <BrandLogo />
            </Link>
            <p className="mt-3 text-sm leading-relaxed font-light text-muted-foreground">
              {tFooter("tagline")}
            </p>
          </div>

          <div>
            <p className="text-sm font-normal text-foreground">
              {tFooter("navigation")}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-light text-muted-foreground">
              <li>
                <Link href="/" className="transition-opacity hover:opacity-75">
                  {tNav("home")}
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition-opacity hover:opacity-75"
                >
                  {tNav("services")}
                </Link>
              </li>
              <li>
                <Link
                  href="/work"
                  className="transition-opacity hover:opacity-75"
                >
                  {tNav("work")}
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="transition-opacity hover:opacity-75"
                >
                  {tNav("pricing")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-normal text-foreground">
              {tFooter("company")}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-light text-muted-foreground">
              <li>
                <Link
                  href="/about"
                  className="transition-opacity hover:opacity-75"
                >
                  {tNav("about")}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-opacity hover:opacity-75"
                >
                  {tNav("contact")}
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="transition-opacity hover:opacity-75"
                >
                  {tNav("admin")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-normal text-foreground">
              {tFooter("legal")}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-light text-muted-foreground">
              <li>
                <Link
                  href="/legal/privacy"
                  className="transition-opacity hover:opacity-75"
                >
                  {tFooter("privacy")}
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/terms"
                  className="transition-opacity hover:opacity-75"
                >
                  {tFooter("terms")}
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/cookies"
                  className="transition-opacity hover:opacity-75"
                >
                  {tFooter("cookies")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-xs font-light text-muted-foreground">
          © {new Date().getFullYear()} {tFooter("copyright")}
        </div>
      </div>
    </footer>
  );
}
