"use client";

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Clock, Globe, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import toast from "react-hot-toast";
import { contactService } from "@/services/contact.service";
import { servicesService } from "@/services/services.service";
import { PageHeader } from "@/components/shared/PageHeader";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";

export function ContactPageContent() {
  const t = useTranslations("pages.contact");
  const tSec = useTranslations("servicesSection");

  const { data: apiServices, isError: servicesError } = useQuery({
    queryKey: ["public-services"],
    queryFn: () => servicesService.getPublic(),
    retry: false,
  });

  const fallbackServices = tSec.raw("fallback") as Array<{ title: string }>;
  const serviceOptions =
    !servicesError && apiServices && apiServices.length > 0
      ? apiServices.map((s) => ({ value: s.title, label: s.title }))
      : fallbackServices.map((s) => ({ value: s.title, label: s.title }));

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    serviceInterest: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || trimmedMessage.length < 10) {
      toast.error(t("form.validationError"));
      return;
    }

    setSubmitting(true);
    try {
      await contactService.submit({
        name: trimmedName,
        email: trimmedEmail,
        phone: form.phone.trim() || undefined,
        company: form.company.trim() || undefined,
        serviceInterest: form.serviceInterest || undefined,
        subject: trimmedSubject,
        message: trimmedMessage,
      });
      toast.success(t("form.success"));
      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        serviceInterest: "",
        subject: "",
        message: "",
      });
    } catch {
      toast.error(t("form.error"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />

      <section className="py-16 md:py-24">
        <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 border border-border p-6 sm:p-8 lg:col-span-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Input
                  id="contact-name"
                  label={t("form.name")}
                  placeholder={t("form.namePlaceholder")}
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <Input
                  id="contact-email"
                  type="email"
                  label={t("form.email")}
                  placeholder={t("form.emailPlaceholder")}
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Input
                  id="contact-phone"
                  label={t("form.phone")}
                  placeholder={t("form.phonePlaceholder")}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
                <Input
                  id="contact-company"
                  label={t("form.company")}
                  placeholder={t("form.companyPlaceholder")}
                  value={form.company}
                  onChange={(e) =>
                    setForm({ ...form, company: e.target.value })
                  }
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <Select
                    id="contact-service"
                    label={t("form.serviceInterest")}
                    placeholder={t("form.servicePlaceholder")}
                    options={serviceOptions}
                    value={form.serviceInterest}
                    onChange={(value) =>
                      setForm({ ...form, serviceInterest: value })
                    }
                  />
                  {servicesError && (
                    <p className="mt-1 text-xs font-light text-muted-foreground">
                      {t("form.servicesFallbackHint")}
                    </p>
                  )}
                </div>
                <Input
                  id="contact-subject"
                  label={t("form.subject")}
                  placeholder={t("form.subjectPlaceholder")}
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                />
              </div>

              <Textarea
                id="contact-message"
                label={t("form.message")}
                placeholder={t("form.messagePlaceholder")}
                rows={5}
                required
                minLength={10}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />

              <Button type="submit" size="lg" loading={submitting}>
                {submitting ? t("form.submitting") : t("form.submit")}
              </Button>
            </form>

            <aside className="space-y-6 border border-border p-6 sm:p-8 lg:col-span-4">
              <h2 className="text-lg font-normal text-foreground">
                {t("info.heading")}
              </h2>
              <div className="space-y-5 border-t border-border pt-6">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <div>
                    <p className="text-xs font-light text-muted-foreground">
                      {t("info.emailLabel")}
                    </p>
                    <p className="mt-0.5 text-sm font-normal text-foreground">
                      {t("info.emailValue")}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <div>
                    <p className="text-xs font-light text-muted-foreground">
                      {t("info.hoursLabel")}
                    </p>
                    <p className="mt-0.5 text-sm font-normal text-foreground">
                      {t("info.hoursValue")}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <div>
                    <p className="text-xs font-light text-muted-foreground">
                      {t("info.locationLabel")}
                    </p>
                    <p className="mt-0.5 text-sm font-normal text-foreground">
                      {t("info.locationValue")}
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
