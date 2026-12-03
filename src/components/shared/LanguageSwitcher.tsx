"use client";

import React from "react";
import { Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { AppLocale } from "@/i18n/routing";
import { SUPPORTED_LANGUAGES } from "@/constants/languages";
import { Select } from "@/components/ui/Select";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({
  className,
  selectClassName,
}: {
  className?: string;
  selectClassName?: string;
}) {
  const locale = useLocale() as AppLocale;
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("nav");

  const options = SUPPORTED_LANGUAGES.map((lang) => ({
    value: lang.code,
    label: lang.shortLabel,
  }));

  return (
    <div className={cn("w-24", className)}>
      <Select
        size="sm"
        ariaLabel={t("language")}
        value={locale}
        onChange={(nextLocale) =>
          router.replace(pathname, { locale: nextLocale as AppLocale })
        }
        options={options}
        leftIcon={<Globe className="h-3.5 w-3.5" />}
        className={selectClassName}
      />
    </div>
  );
}
