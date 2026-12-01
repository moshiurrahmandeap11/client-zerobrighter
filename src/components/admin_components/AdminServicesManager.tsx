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
import { DataTable } from "@/components/shared/DataTable";
import { ImageUpload } from "@/components/shared/ImageUpload";

export function AdminServicesManager() {
  const t = useTranslations("admin.services");
  const qc = useQueryClient();

  const { data: services = [] } = useQuery({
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
      const payload = {
        title: form.title,
        slug: form.slug || undefined,
        shortDescription: form.shortDescription || undefined,
        description: form.description,
        priceLabel: form.priceLabel || undefined,
        features: form.features
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        coverImageUrl: form.coverImageUrl || undefined,
        coverPublicId: form.coverPublicId || undefined,
        isFeatured: form.isFeatured,
        isActive: form.isActive,
      };
      return editingId
        ? servicesService.update(editingId, payload)
        : servicesService.create(payload);
    },
    onSuccess: () => {
      toast.success("Saved");
      qc.invalidateQueries({ queryKey: ["admin-services"] });
      setOpen(false);
    },
    onError: () => toast.error("Failed to save service"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => servicesService.remove(id),
    onSuccess: () => {
      toast.success("Deleted");
      qc.invalidateQueries({ queryKey: ["admin-services"] });
    },
  });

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
            render: (r) => (r.isActive ? "Yes" : "No"),
          },
          {
            key: "actions",
            header: "",
            render: (r) => (
              <div className="flex justify-end gap-2">
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => openEdit(r)}
                >
                  <Edit2 className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => deleteMutation.mutate(r.id)}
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
              placeholder="auto-generated"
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
