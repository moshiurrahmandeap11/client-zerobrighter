"use client";

import React, { useState } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/shared/Reveal";

export function CompareRoiSection() {
  const t = useTranslations("compare");
  const oldItems = t.raw("oldItems") as string[];
  const newItems = t.raw("newItems") as string[];

  const [team, setTeam] = useState(12);
  const [hours, setHours] = useState(8);

  const savedHours = Math.round(team * hours * 4 * 0.55);

  return (
    <section id="compare" className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
      <Reveal>
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {t("eyebrow")}
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight mt-4 leading-[1.05] text-foreground">
            {t("heading")}
          </h2>
          <p className="text-muted-foreground text-lg mt-5 leading-relaxed">
            {t("subheading")}
          </p>
        </div>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2">
        <Reveal>
          <div className="h-full bg-card border border-line rounded-[28px] p-8 md:p-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-muted-foreground bg-surface rounded-full px-3 py-1.5">
              {t("oldTag")}
            </span>
            <h3 className="font-display text-2xl font-semibold mt-5 text-foreground">
              {t("oldTitle")}
            </h3>
            <ul className="mt-6 space-y-4 text-[15px] text-muted-foreground">
              {oldItems.map((item) => (
                <li key={item} className="flex gap-3">
                  <X className="h-4 w-4 mt-1 shrink-0 text-foreground/40" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="h-full bg-lime text-ink rounded-[28px] p-8 md:p-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-ink bg-white/60 rounded-full px-3 py-1.5">
              {t("newTag")}
            </span>
            <h3 className="font-display text-2xl font-semibold mt-5">
              {t("newTitle")}
            </h3>
            <ul className="mt-6 space-y-4 text-[15px] text-ink/85">
              {newItems.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="h-4 w-4 mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.08}>
        <div
          id="roi"
          className="mt-5 bg-card border border-line rounded-[28px] p-8 md:p-10 grid gap-8 lg:grid-cols-12 items-center"
        >
          <div className="lg:col-span-4">
            <h3 className="font-display text-2xl font-semibold text-foreground">
              {t("roiTitle")}
            </h3>
            <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
              {t("roiSubtitle")}
            </p>
          </div>

          <div className="lg:col-span-4 space-y-7">
            <div>
              <div className="flex justify-between gap-4 text-sm font-medium text-foreground">
                <span>{t("roiTeamLabel")}</span>
                <span id="roi-team-val" className="font-display text-lg shrink-0">
                  {team}
                </span>
              </div>
              <input
                id="roi-team"
                type="range"
                min={3}
                max={100}
                value={team}
                onChange={(e) => setTeam(Number(e.target.value))}
                className="w-full mt-3 accent-ink dark:accent-lime cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between gap-4 text-sm font-medium text-foreground">
                <span>{t("roiHoursLabel")}</span>
                <span id="roi-hours-val" className="font-display text-lg shrink-0">
                  {hours}
                </span>
              </div>
              <input
                id="roi-hours"
                type="range"
                min={2}
                max={20}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="w-full mt-3 accent-ink dark:accent-lime cursor-pointer"
              />
            </div>
          </div>

          <div className="lg:col-span-4 bg-surface rounded-[24px] p-6">
            <p className="text-sm text-muted-foreground">{t("roiOutputLabel")}</p>
            <p className="font-display text-6xl font-semibold tracking-tight mt-2 text-foreground">
              ~<span id="roi-output">{savedHours}</span>
              <span className="text-2xl ml-1">h</span>
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4 text-foreground hover:opacity-80 transition"
            >
              <span>{t("roiCta")}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
