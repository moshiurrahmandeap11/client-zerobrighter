"use client";

import React, { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/shared/Reveal";
import { FaqEntry } from "@/components/shared/FAQ";

export function FaqSection() {
  const t = useTranslations("faq");
  const items = t.raw("items") as FaqEntry[];
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {t("eyebrow")}
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight mt-4 leading-[1.05] text-foreground">
              {t("heading")}
            </h2>
            <p className="text-muted-foreground text-lg mt-5 leading-relaxed">
              {t("subheading")}
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 font-semibold underline underline-offset-4 text-foreground hover:opacity-80 transition"
            >
              <span>{t("contactCta")}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="bg-card border border-line rounded-[20px] p-6"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-6 cursor-pointer text-left"
                >
                  <span className="font-semibold text-[17px] text-foreground">
                    {item.question}
                  </span>
                  <span
                    className={`shrink-0 grid place-items-center w-8 h-8 rounded-full bg-surface text-foreground transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 text-muted-foreground leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
