"use client";

import React from "react";
import {
  SiCloudinary,
  SiExpress,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { Code2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/shared/Reveal";

interface TechItem {
  name: string;
  category: string;
}

const iconMap: Record<string, React.ReactNode> = {
  "Next.js": <SiNextdotjs className="h-5 w-5" />,
  TypeScript: <SiTypescript className="h-5 w-5" />,
  React: <SiReact className="h-5 w-5" />,
  "Tailwind CSS": <SiTailwindcss className="h-5 w-5" />,
  "Express.js": <SiExpress className="h-5 w-5" />,
  Prisma: <SiPrisma className="h-5 w-5" />,
  PostgreSQL: <SiPostgresql className="h-5 w-5" />,
  Cloudinary: <SiCloudinary className="h-5 w-5" />,
};

export function TechStackSection() {
  const t = useTranslations("techStack");
  const items = t.raw("items") as TechItem[];

  return (
    <section className="border-b border-border py-20 md:py-24">
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="text-2xl font-normal tracking-tight text-foreground sm:text-3xl">
              {t("heading")}
            </h2>
            <p className="mt-2 text-base font-light text-muted-foreground">
              {t("subheading")}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {items.map((item, idx) => (
            <Reveal key={item.name} delay={idx * 0.04}>
              <div className="flex items-center gap-3.5 border border-border p-5">
                <span className="text-foreground">
                  {iconMap[item.name] ?? <Code2 className="h-5 w-5" />}
                </span>
                <div>
                  <p className="text-sm font-normal text-foreground">
                    {item.name}
                  </p>
                  <p className="text-xs font-light text-muted-foreground">
                    {item.category}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
