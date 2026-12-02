"use client";

import React from "react";
import { ArrowRight, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/shared/Reveal";

export function CtaBannerSection() {
  const t = useTranslations("cta");
  const tFooter = useTranslations("footer");

  return (
    <section id="contact" className="pt-4 pb-20">
      <Reveal>
        <div className="rounded-[32px] border border-border bg-card p-10 lg:p-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <h2 className="font-display text-4xl lg:text-6xl font-bold tracking-tight max-w-2xl leading-[1.02] text-foreground">
            {t("heading")}
          </h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/contact"
              className="inline-flex justify-center items-center gap-2 bg-inverse-bg text-inverse-fg font-semibold px-6 py-3.5 rounded-full hover:opacity-85 transition"
            >
              <span>{t("primary")}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`mailto:${tFooter("email")}`}
              className="inline-flex justify-center items-center gap-2 border border-foreground/20 text-foreground font-medium px-6 py-3.5 rounded-full hover:bg-foreground/5 transition"
            >
              <Mail className="h-4 w-4" />
              <span>{t("secondary")}</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
