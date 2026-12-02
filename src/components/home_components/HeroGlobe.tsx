"use client";

import React, { useCallback, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { bebasNeue } from "@/lib/fonts";

const HeroGlobeCanvas = dynamic(() => import("./HeroGlobeCanvas"), {
  ssr: false,
  loading: () => null,
});

export function HeroGlobe() {
  const t = useTranslations("hero.globeCard");
  const locale = useLocale();
  const isIndic = locale === "bn";
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);

  const handleDiameterChange = useCallback((diameterPx: number) => {
    wrapperRef.current?.style.setProperty("--globe-d", `${diameterPx}px`);
  }, []);

  const continentNames: Record<string, string> = {
    bd: t("continents.bd"),
    europe: t("continents.europe"),
    africa: t("continents.africa"),
    america: t("continents.america"),
    oceania: t("continents.oceania"),
  };

  const desktopTextClass = isIndic
    ? "font-sans font-bold text-foreground whitespace-nowrap text-[clamp(1.75rem,4.2vw,4.75rem)] leading-[1.25] py-2"
    : `${bebasNeue.className} uppercase whitespace-nowrap text-[clamp(2.5rem,6.8vw,8.25rem)] leading-[0.95] py-2 bg-gradient-to-b from-foreground via-foreground/90 to-foreground/50 bg-clip-text text-transparent`;

  const mobileTextClass = isIndic
    ? "font-sans font-bold text-foreground text-4xl sm:text-5xl leading-[1.25] py-1"
    : `${bebasNeue.className} uppercase text-5xl sm:text-6xl leading-none py-1 bg-gradient-to-b from-foreground via-foreground/90 to-foreground/50 bg-clip-text text-transparent`;

  return (
    <div
      ref={wrapperRef}
      id="hero-globe"
      className="relative flex w-full flex-col h-[clamp(520px,78dvh,760px)] overflow-x-clip"
    >
      <h2 className="sr-only">
        {t("leftTitle")} {t("rightTitle")}
      </h2>

      {/* Mobile title above globe */}
      <motion.div
        aria-hidden="true"
        initial={isIndic ? { opacity: 0, y: 8 } : { opacity: 0, letterSpacing: "0.2em" }}
        animate={
          isReady
            ? isIndic
              ? { opacity: 1, y: 0 }
              : { opacity: 1, letterSpacing: "0.08em" }
            : { opacity: 0 }
        }
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none select-none flex items-center justify-center gap-3 px-4 pt-5 md:hidden"
      >
        <span className={mobileTextClass}>
          {t("leftTitle")} {t("rightTitle")}
        </span>
      </motion.div>

      {/* Desktop split typography anchored right beside the globe's left & right edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-20 hidden md:flex items-center justify-center"
      >
        <motion.div
          initial={
            isIndic
              ? { opacity: 0, scale: 0.97 }
              : { opacity: 0, scale: 0.97, letterSpacing: "0.16em" }
          }
          animate={
            isReady
              ? isIndic
                ? { opacity: 1, scale: 1 }
                : { opacity: 1, scale: 1, letterSpacing: "0.06em" }
              : { opacity: 0 }
          }
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-full items-center justify-center px-4"
        >
          <div className="flex flex-1 min-w-0 justify-end pr-4 lg:pr-7">
            <span className={desktopTextClass}>{t("leftTitle")}</span>
          </div>

          <div
            className="shrink-0"
            style={{ width: "var(--globe-d, min(54vw, 62dvh))" }}
          />

          <div className="flex flex-1 min-w-0 justify-start pl-4 lg:pl-7">
            <span className={desktopTextClass}>{t("rightTitle")}</span>
          </div>
        </motion.div>
      </div>

      {/* Interactive 3D globe layer */}
      <div className="relative z-10 min-h-0 flex-1 w-full">
        <HeroGlobeCanvas
          continentNames={continentNames}
          fallbackLabels={{
            fallbackTitle: t("fallbackTitle"),
            fallbackSubtitle: t("fallbackSubtitle"),
          }}
          onGlobeDiameterChange={handleDiameterChange}
          onReadyChange={setIsReady}
        />
      </div>
    </div>
  );
}
