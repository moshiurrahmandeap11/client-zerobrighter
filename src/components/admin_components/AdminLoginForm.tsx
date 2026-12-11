"use client";

import React, { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Lock } from "lucide-react";
import { useTranslations } from "next-intl";
import toast from "react-hot-toast";
import { useRouter } from "@/i18n/navigation";
import { authService } from "@/services/auth.service";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function AdminLoginForm() {
  const t = useTranslations("admin");
  const router = useRouter();
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { data: admin } = useQuery({
    queryKey: ["admin-me"],
    queryFn: () => authService.getMe(),
    retry: false,
  });

  useEffect(() => {
    if (admin) {
      router.replace("/admin");
    }
  }, [admin, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await authService.login({ email, password });
      queryClient.setQueryData(["admin-me"], result.admin);
      router.replace("/admin");
    } catch {
      toast.error(t("invalidCredentials"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-background px-5 py-8 text-foreground">
      <div className="mx-auto flex w-full max-w-md items-center justify-between">
        <BrandLogo size="sm" />
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>

      <div className="mx-auto w-full max-w-md border border-border p-7 sm:p-9">
        <div className="flex items-center gap-2.5">
          <Lock className="h-4 w-4 text-muted-foreground" />
          <h1 className="text-2xl font-normal text-foreground">
            {t("loginTitle")}
          </h1>
        </div>
        <p className="mt-2 text-sm font-light text-muted-foreground">
          {t("loginSubtitle")}
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <Input
            id="admin-email"
            type="email"
            label={t("email")}
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@zerobrighter.com"
          />
          <Input
            id="admin-password"
            type="password"
            label={t("password")}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
          <Button type="submit" fullWidth size="lg" loading={loading}>
            {loading ? t("signingIn") : t("signIn")}
          </Button>
        </form>
      </div>

      <div />
    </div>
  );
}
