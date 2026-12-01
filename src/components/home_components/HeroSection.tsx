"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section className="border-b border-border py-20 md:py-32">
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <h1 className="text-4xl leading-[1.12] font-normal tracking-tight text-foreground sm:text-5xl md:text-6xl">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed font-light text-muted-foreground sm:text-xl">
            {t("subtitle")}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/contact">
              <Button
                size="lg"
                variant="primary"
                icon={<ArrowRight className="h-4 w-4" />}
                iconPosition="right"
              >
                {t("primaryCta")}
              </Button>
            </Link>
            <Link href="/work">
              <Button size="lg" variant="outline">
                {t("secondaryCta")}
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
