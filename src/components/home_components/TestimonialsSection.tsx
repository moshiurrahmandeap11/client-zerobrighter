"use client";

import React, { useState } from "react";
import { Quote } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/shared/Reveal";

interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  avatar?: string;
}

function TestimonialAvatar({
  src,
  alt,
}: {
  src?: string;
  alt: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    const initials = alt
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("");

    return (
      <span className="grid place-items-center w-11 h-11 rounded-full bg-surface border border-line text-xs font-semibold text-foreground shrink-0">
        {initials}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="w-11 h-11 rounded-full object-cover shrink-0"
    />
  );
}

export function TestimonialsSection() {
  const t = useTranslations("testimonials");
  const items = t.raw("items") as TestimonialItem[];

  return (
    <section id="testimonials" className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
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

      <div className="grid gap-5 md:grid-cols-3">
        {items.map((item, idx) => (
          <Reveal key={item.author} delay={idx * 0.05}>
            <figure className="h-full bg-card border border-line rounded-[24px] p-7 flex flex-col">
              <span className="grid place-items-center w-11 h-11 rounded-full bg-lime text-ink">
                <Quote className="h-4 w-4" />
              </span>
              <blockquote className="mt-6 text-[17px] leading-relaxed text-foreground">
                {item.quote}
              </blockquote>
              <figcaption className="mt-auto pt-8 flex items-center gap-3">
                <TestimonialAvatar src={item.avatar} alt={item.author} />
                <div>
                  <p className="font-semibold text-sm text-foreground">
                    {item.author}
                  </p>
                  <p className="text-xs text-muted-foreground">{item.role}</p>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
