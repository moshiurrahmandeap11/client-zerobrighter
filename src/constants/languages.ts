import { AppLocale } from "@/i18n/routing";

export const SUPPORTED_LANGUAGES: Array<{
  code: AppLocale;
  shortLabel: string;
  label: string;
}> = [
  { code: "en", shortLabel: "En", label: "English" },
  { code: "fr", shortLabel: "Fr", label: "Français" },
  { code: "es", shortLabel: "Esp", label: "Español" },
  { code: "bn", shortLabel: "Bn", label: "বাংলা" },
];
