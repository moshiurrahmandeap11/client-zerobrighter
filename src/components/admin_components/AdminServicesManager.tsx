"use client";

import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Edit2, Plus, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import toast from "react-hot-toast";
import { servicesService } from "@/services/services.service";
import { ServiceItem } from "@/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Checkbox } from "@/components/ui/Checkbox";
import { Modal } from "@/components/ui/Modal";
import { Skeleton } from "@/components/ui/Skeleton";
import { DataTable } from "@/components/shared/DataTable";
import { ImageUpload } from "@/components/shared/ImageUpload";

export function AdminServicesManager() {
  const t = useTranslations("admin.services");
  const tCommon = useTranslations("admin.common");
  const qc = useQueryClient();

  const {
    data: services = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["admin-services"],
    queryFn: () => servicesService.getAllAdmin(),
  });

  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: "",
    slug: "",
    shortDescription: "",
    description: "",
    priceLabel: "",
    features: "",
    coverImageUrl: "",
    coverPublicId: "",
    isFeatured: false,
    isActive: true,
  });

  const saveMutation = useMutation({
    mutationFn: () => {
      const emptyVal = editingId ? null : undefined;
      const payload = {
        title: form.title,
        slug: form.slug.trim() || undefined,
        shortDescription: form.shortDescription.trim() || emptyVal,
        description: form.description,
        priceLabel: form.priceLabel.trim() || emptyVal,
        features: form.features
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        coverImageUrl: form.coverImageUrl.trim() || emptyVal,
        coverPublicId: form.coverPublicId.trim() || emptyVal,
        isFeatured: form.isFeatured,
        isActive: form.isActive,
      };
      return editingId
        ? servicesService.update(editingId, payload)
        : servicesService.create(payload);
    },
    onSuccess: () => {
      toast.success(tCommon("saved"));
      qc.invalidateQueries({ queryKey: ["admin-services"] });
      qc.invalidateQueries({ queryKey: ["public-services"] });
      setOpen(false);
    },
    onError: () => toast.error(t("saveFailed")),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => servicesService.remove(id),
    onSuccess: () => {
      toast.success(tCommon("deleted"));
      qc.invalidateQueries({ queryKey: ["admin-services"] });
      qc.invalidateQueries({ queryKey: ["public-services"] });
    },
    onError: () => toast.error(tCommon("deleteFailed")),
  });

  const handleDelete = (id: string) => {
    if (window.confirm(tCommon("confirmDelete"))) {
      deleteMutation.mutate(id);
    }
  };

  const openCreate = () => {
    setEditingId(null);
    setForm({
      title: "",
      slug: "",
      shortDescription: "",
      description: "",
      priceLabel: "",
      features: "",
      coverImageUrl: "",
      coverPublicId: "",
      isFeatured: false,
      isActive: true,
    });
    setOpen(true);
  };

  const openEdit = (item: ServiceItem) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      slug: item.slug,
      shortDescription: item.shortDescription || "",
      description: item.description,
      priceLabel: item.priceLabel || "",
      features: (item.features || []).join(", "),
      coverImageUrl: item.coverImageUrl || "",
      coverPublicId: item.coverPublicId || "",
      isFeatured: item.isFeatured,
      isActive: item.isActive,
    });
    setOpen(true);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-10 w-32" />
        </div>
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-4 rounded-md border border-border p-8 text-center">
        <p className="text-sm text-muted-foreground">{tCommon("loadError")}</p>
        <Button variant="outline" size="sm" onClick={() => refetch()}>
          {tCommon("retry")}
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-normal text-foreground">{t("heading")}</h1>
        <Button onClick={openCreate} icon={<Plus className="h-4 w-4" />}>
          {t("add")}
        </Button>
      </div>

      <DataTable
        rows={services}
        columns={[
          { key: "title", header: t("title"), render: (r) => r.title },
          { key: "slug", header: t("slug"), render: (r) => r.slug },
          {
            key: "price",
            header: t("priceLabel"),
            render: (r) => r.priceLabel || "—",
          },
          {
            key: "active",
            header: t("active"),
            render: (r) => (r.isActive ? tCommon("yes") : tCommon("no")),
          },
          {
            key: "actions",
            header: "",
            render: (r) => (
              <div className="flex justify-end gap-2">
                <Button
                  size="icon"
                  variant="outline"
                  aria-label={t("edit")}
                  onClick={() => openEdit(r)}
                >
                  <Edit2 className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  aria-label={t("delete")}
                  onClick={() => handleDelete(r.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ),
          },
        ]}
      />

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={editingId ? t("edit") : t("add")}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveMutation.mutate();
          }}
          className="space-y-4"
        >
          <Input
            label={t("title")}
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label={t("slug")}
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              placeholder={t("slugPlaceholder")}
            />
            <Input
              label={t("priceLabel")}
              value={form.priceLabel}
              onChange={(e) => setForm({ ...form, priceLabel: e.target.value })}
            />
          </div>
          <Input
            label={t("shortDescription")}
            value={form.shortDescription}
            onChange={(e) =>
              setForm({ ...form, shortDescription: e.target.value })
            }
          />
          <Textarea
            label={t("description")}
            required
            rows={4}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <Input
            label={t("features")}
            value={form.features}
            onChange={(e) => setForm({ ...form, features: e.target.value })}
          />
          <div className="space-y-2">
            <Input
              label={t("coverImageUrl")}
              value={form.coverImageUrl}
              onChange={(e) =>
                setForm({ ...form, coverImageUrl: e.target.value })
              }
            />
            <ImageUpload
              folder="zero-brighter/services"
              onUploaded={(asset) =>
                setForm({
                  ...form,
                  coverImageUrl: asset.secureUrl,
                  coverPublicId: asset.publicId,
                })
              }
            />
          </div>
          <div className="flex items-center gap-6">
            <Checkbox
              label={t("featured")}
              checked={form.isFeatured}
              onChange={(v) => setForm({ ...form, isFeatured: v })}
            />
            <Checkbox
              label={t("active")}
              checked={form.isActive}
              onChange={(v) => setForm({ ...form, isActive: v })}
            />
          </div>
          <div className="flex justify-end pt-2">
            <Button type="submit" loading={saveMutation.isPending}>
              {t("save")}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
