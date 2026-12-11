"use client";

import React, { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  FileText,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { authService } from "@/services/auth.service";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { Skeleton } from "@/components/ui/Skeleton";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const t = useTranslations("admin");
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { data: admin, isLoading, isError } = useQuery({
    queryKey: ["admin-me"],
    queryFn: () => authService.getMe(),
    retry: false,
  });

  useEffect(() => {
    if (!isLoading && (isError || !admin)) {
      router.replace("/admin/login");
    }
  }, [isLoading, isError, admin, router]);

  const handleLogout = async () => {
    try {
      await authService.logout();
    } catch {
      // Proceed to clear local session state even if logout request fails
    } finally {
      queryClient.removeQueries({ queryKey: ["admin-me"] });
      queryClient.clear();
      router.replace("/admin/login");
    }
  };

  if (isLoading || !admin) {
    return (
      <div className="mx-auto w-full space-y-6 p-8 lg:w-9/12">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  const navItems = [
    { href: "/admin", label: t("nav.overview"), icon: LayoutDashboard },
    { href: "/admin/cms", label: t("nav.cms"), icon: FileText },
    { href: "/admin/services", label: t("nav.services"), icon: Layers },
    { href: "/admin/contacts", label: t("nav.contacts"), icon: Mail },
    { href: "/admin/media", label: t("nav.media"), icon: ImageIcon },
  ];

  const renderLinks = () => (
    <nav className="space-y-1">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active =
          item.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setSidebarOpen(false)}
            className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-normal transition-opacity hover:opacity-75 ${
              active
                ? "bg-inverse-bg text-inverse-fg"
                : "text-foreground"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background">
        <div className="flex h-16 items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((p) => !p)}
              aria-label="Menu"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-border lg:hidden"
            >
              {sidebarOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
            <BrandLogo size="sm" />
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="hidden text-sm font-light text-muted-foreground transition-opacity hover:opacity-75 sm:inline-block"
            >
              {t("nav.backToSite")}
            </Link>
            <LanguageSwitcher />
            <ThemeToggle />
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-md border border-border px-3 text-sm font-normal text-foreground transition-opacity hover:opacity-75"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">{t("logout")}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="hidden w-60 shrink-0 border-r border-border p-4 lg:block">
          {renderLinks()}
        </aside>

        {sidebarOpen && (
          <aside className="fixed inset-y-16 left-0 z-30 w-60 border-r border-border bg-background p-4 lg:hidden">
            {renderLinks()}
          </aside>
        )}

        <main className="min-w-0 flex-1 p-5 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
