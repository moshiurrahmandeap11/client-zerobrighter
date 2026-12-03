"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { Check, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { contactService } from "@/services/contact.service";

interface QuickDemoContextValue {
  openDemo: () => void;
  closeDemo: () => void;
}

const QuickDemoContext = createContext<QuickDemoContextValue>({
  openDemo: () => {},
  closeDemo: () => {},
});

export function useQuickDemo() {
  return useContext(QuickDemoContext);
}

export function QuickDemoProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  const openDemo = useCallback(() => setOpen(true), []);
  const closeDemo = useCallback(() => setOpen(false), []);

  return (
    <QuickDemoContext.Provider value={{ openDemo, closeDemo }}>
      {children}
      <QuickDemoModal open={open} onClose={closeDemo} />
    </QuickDemoContext.Provider>
  );
}

function QuickDemoModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const t = useTranslations("demoModal");
  const industryOptions = t.raw("industryOptions") as string[];

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [industry, setIndustry] = useState(industryOptions[0] ?? "");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setName("");
      setContact("");
      setNotes("");
    }, 150);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const trimmedContact = contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);

    if (isEmail) {
      const selectedIndustry = industry || industryOptions[0] || "Demo Request";
      const messageBody =
        notes.trim().length >= 10
          ? notes.trim()
          : `Live demo request for ${selectedIndustry}${notes.trim() ? `: ${notes.trim()}` : "."}`;
      try {
        await contactService.submit({
          name: name.trim() || "Website Visitor",
          email: trimmedContact,
          serviceInterest: selectedIndustry,
          subject: `Quick Demo Request — ${selectedIndustry}`,
          message: messageBody,
        });
      } catch {
        // Keep confirmation flow smooth even when API is unavailable locally
      }
    }

    setSubmitting(false);
    setSubmitted(true);
  };

  if (!open) return null;

  return (
    <div
      id="demo"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-[2px]"
    >
      <div
        id="demo-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-modal-title"
        className="w-full max-w-lg bg-card border border-line rounded-[28px] p-7 md:p-9 relative text-foreground shadow-xl"
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close"
          className="absolute top-5 right-5 grid place-items-center w-9 h-9 rounded-full bg-surface text-foreground cursor-pointer transition-opacity hover:opacity-75"
        >
          <X className="h-4 w-4" />
        </button>

        {!submitted ? (
          <form id="demo-form" onSubmit={handleSubmit} className="space-y-5">
            <div>
              <h3 id="demo-modal-title" className="font-display text-2xl font-semibold">
                {t("title")}
              </h3>
              <p className="text-sm text-muted-foreground mt-2">
                {t("subtitle")}
              </p>
            </div>

            <label className="block text-sm font-medium">
              {t("nameLabel")}
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("namePlaceholder")}
                className="mt-2 w-full h-11 px-4 rounded-xl border border-line bg-surface text-sm font-normal text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground"
              />
            </label>

            <label className="block text-sm font-medium">
              {t("contactLabel")}
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={t("contactPlaceholder")}
                className="mt-2 w-full h-11 px-4 rounded-xl border border-line bg-surface text-sm font-normal text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground"
              />
            </label>

            <label className="block text-sm font-medium">
              {t("industryLabel")}
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="mt-2 w-full h-11 px-4 rounded-xl border border-line bg-surface text-sm font-normal text-foreground focus:outline-none focus:border-foreground"
              >
                {industryOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-sm font-medium">
              {t("notesLabel")}{" "}
              <span className="text-muted-foreground font-normal">
                {t("notesOptional")}
              </span>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t("notesPlaceholder")}
                className="mt-2 w-full px-4 py-3 rounded-xl border border-line bg-surface text-sm font-normal text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground"
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-12 rounded-full bg-inverse-bg text-inverse-fg font-semibold cursor-pointer hover:opacity-90 transition disabled:opacity-60"
            >
              {submitting ? t("submitting") : t("submit")}
            </button>
          </form>
        ) : (
          <div id="demo-success" className="text-center py-8">
            <span className="inline-grid place-items-center w-14 h-14 rounded-full bg-lime text-ink">
              <Check className="h-6 w-6" />
            </span>
            <h3 className="font-display text-2xl font-semibold mt-5">
              {t("successTitle")}
            </h3>
            <p className="text-muted-foreground mt-3 leading-relaxed">
              {t("successText")}
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-7 h-11 px-6 rounded-full bg-inverse-bg text-inverse-fg font-semibold cursor-pointer hover:opacity-90 transition"
            >
              {t("done")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
