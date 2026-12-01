"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/shared/Reveal";

export function CtaBannerSection() {
  const t = useTranslations("cta");

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
        <Reveal>
          <div className="border border-border bg-inverse-bg px-6 py-14 text-inverse-fg sm:px-12 md:py-16">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-normal tracking-tight sm:text-4xl">
                  {t("heading")}
                </h2>
                <p className="mt-3 text-base font-light opacity-80">
                  {t("subheading")}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="border border-inverse-fg bg-inverse-fg text-inverse-bg"
                    icon={<ArrowRight className="h-4 w-4" />}
                    iconPosition="right"
                  >
                    {t("primary")}
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button
                    size="lg"
                    className="border border-inverse-fg/40 bg-transparent text-inverse-fg"
                  >
                    {t("secondary")}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
