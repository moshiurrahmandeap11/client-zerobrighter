"use client";

import React from "react";
import {
  Factory,
  GraduationCap,
  Hospital,
  ShoppingBag,
  ShoppingCart,
  Truck,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/shared/Reveal";

interface TrustPartner {
  name: string;
  industry: string;
}

const partnerIcons = [
  <Hospital key="hospital" className="h-4 w-4" />,
  <GraduationCap key="education" className="h-4 w-4" />,
  <ShoppingCart key="retail" className="h-4 w-4" />,
  <Factory key="manufacturing" className="h-4 w-4" />,
  <Truck key="logistics" className="h-4 w-4" />,
  <ShoppingBag key="commerce" className="h-4 w-4" />,
];

export function TrustBarSection() {
  const t = useTranslations("trust");
  const partners = t.raw("partners") as TrustPartner[];

  return (
    <section id="trust" className="mx-auto max-w-7xl px-6 lg:px-8 pt-12">
      <Reveal>
        <div className="flex flex-col gap-5 items-center">
          <p className="text-sm text-muted-foreground text-center">
            {t("caption")}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {partners.map((partner, idx) => (
              <div
                key={partner.name}
                className="flex items-center gap-3 rounded-2xl bg-card border border-line px-4 py-2.5"
              >
                <span className="grid place-items-center w-8 h-8 rounded-xl bg-surface text-foreground">
                  {partnerIcons[idx] ?? partnerIcons[0]}
                </span>
                <div>
                  <p className="text-sm font-semibold leading-tight text-foreground">
                    {partner.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {partner.industry}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
