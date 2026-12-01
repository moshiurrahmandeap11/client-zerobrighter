import React from "react";
import { Reveal } from "./Reveal";

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <section className="border-b border-border py-16 md:py-24">
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h1 className="text-3xl leading-tight font-normal tracking-tight text-foreground sm:text-5xl">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-4 text-base leading-relaxed font-light text-muted-foreground sm:text-lg">
                  {subtitle}
                </p>
              )}
            </div>
            {action && <div className="shrink-0">{action}</div>}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
