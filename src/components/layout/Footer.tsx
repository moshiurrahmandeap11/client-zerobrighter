"use client";

import React from "react";
import { Mail } from "lucide-react";
import { SiX } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function Footer() {
  const tNav = useTranslations("nav");
  const tFooter = useTranslations("footer");
  const servicesLinks = tFooter.raw("servicesLinks") as string[];
  const industriesLinks = tFooter.raw("industriesLinks") as string[];

  return (
    <footer id="footer" className="border-t border-border">
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12 py-12 grid md:grid-cols-4 gap-10 text-sm">
        <div>
          <Link
            href="/"
            aria-label={tNav("brand")}
            className="inline-flex items-center transition-opacity hover:opacity-80"
          >
            <BrandLogo size="sm" />
          </Link>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            {tFooter("tagline")}
          </p>
        </div>

        <div>
          <p className="font-semibold mb-4 text-foreground">
            {tFooter("navigation")}
          </p>
          <ul className="space-y-2.5 text-muted-foreground">
            {servicesLinks.map((item) => (
              <li key={item}>
                <Link href="/services" className="hover:text-foreground transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-semibold mb-4 text-foreground">
            {tFooter("company")}
          </p>
          <ul className="space-y-2.5 text-muted-foreground">
            {industriesLinks.map((item) => (
              <li key={item}>
                <Link href="/#industries" className="hover:text-foreground transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-semibold mb-4 text-foreground">
            {tFooter("contactHeading")}
          </p>
          <ul className="space-y-2.5 text-muted-foreground">
            <li>
              <a
                href={`mailto:${tFooter("email")}`}
                className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span>{tFooter("email")}</span>
              </a>
            </li>
            <li>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
              >
                <FaLinkedinIn className="h-3.5 w-3.5 shrink-0" />
                <span>{tFooter("linkedin")}</span>
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
              >
                <SiX className="h-3.5 w-3.5 shrink-0" />
                <span>{tFooter("twitter")}</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12 pb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-muted-foreground">
        <span>
          © {new Date().getFullYear()} {tFooter("copyright")}
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/legal/privacy" className="hover:text-foreground transition-colors">
            {tFooter("privacy")}
          </Link>
          <Link href="/legal/terms" className="hover:text-foreground transition-colors">
            {tFooter("terms")}
          </Link>
          <Link href="/legal/cookies" className="hover:text-foreground transition-colors">
            {tFooter("cookies")}
          </Link>
          <Link href="/admin" className="hover:text-foreground transition-colors">
            {tNav("admin")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
