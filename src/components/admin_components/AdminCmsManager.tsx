"use client";

import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Edit2, Plus, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import toast from "react-hot-toast";
import { cmsService } from "@/services/cms.service";
import { CmsSection } from "@/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Checkbox } from "@/components/ui/Checkbox";
import { Modal } from "@/components/ui/Modal";
import { Skeleton } from "@/components/ui/Skeleton";
import { DataTable } from "@/components/shared/DataTable";
import { ImageUpload } from "@/components/shared/ImageUpload";

export function AdminCmsManager() {
  const t = useTranslations("admin.cms");
  const tCommon = useTranslations("admin.common");
  const qc = useQueryClient();

  const {
    data: sections = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["admin-cms"],
    queryFn: () => cmsService.getAllAdmin(),
  });

  const [open, setOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    key: "",
    page: "home",
    title: "",
    subtitle: "",
    mediaUrl: "",
    mediaPublicId: "",
    contentJson: "{}",
    isPublished: true,
    sortOrder: 0,
  });

  const saveMutation = useMutation({
    mutationFn: () => {
      let parsed: unknown;
      try {
        parsed = JSON.parse(form.contentJson || "{}");
      } catch {
        throw new Error(t("invalidJson"));
      }
      if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
        throw new Error(t("invalidJsonObject"));
      }
      return cmsService.upsert(form.key, {
        page: form.page,
        title: form.title || null,
        subtitle: form.subtitle || null,
        mediaUrl: form.mediaUrl || null,
        mediaPublicId: form.mediaPublicId || null,
        content: parsed as Record<string, unknown>,
        isPublished: form.isPublished,
        sortOrder: Number(form.sortOrder) || 0,
      });
    },
    onSuccess: () => {
      toast.success(tCommon("saved"));
      qc.invalidateQueries({ queryKey: ["admin-cms"] });
      qc.invalidateQueries({ queryKey: ["public-cms"] });
      setOpen(false);
    },
    onError: (err: Error) => toast.error(err.message || tCommon("saveFailed")),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => cmsService.remove(id),
    onSuccess: () => {
      toast.success(t("deleted"));
      qc.invalidateQueries({ queryKey: ["admin-cms"] });
      qc.invalidateQueries({ queryKey: ["public-cms"] });
    },
    onError: () => toast.error(tCommon("deleteFailed")),
  });

  const handleDelete = (id: string) => {
    if (window.confirm(tCommon("confirmDelete"))) {
      deleteMutation.mutate(id);
    }
  };

  const openCreate = () => {
    setIsEditing(false);
    setForm({
      key: "",
      page: "home",
      title: "",
      subtitle: "",
      mediaUrl: "",
      mediaPublicId: "",
      contentJson: "{}",
      isPublished: true,
      sortOrder: 0,
    });
    setOpen(true);
  };

  const openEdit = (item: CmsSection) => {
    setIsEditing(true);
    setForm({
      key: item.key,
      page: item.page,
      title: item.title || "",
      subtitle: item.subtitle || "",
      mediaUrl: item.mediaUrl || "",
      mediaPublicId: item.mediaPublicId || "",
      contentJson: JSON.stringify(item.content || {}, null, 2),
      isPublished: item.isPublished,
      sortOrder: item.sortOrder,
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
        rows={sections}
        columns={[
          { key: "key", header: t("key"), render: (r) => r.key },
          { key: "page", header: t("page"), render: (r) => r.page },
          { key: "title", header: t("title"), render: (r) => r.title || "—" },
          {
            key: "published",
            header: t("published"),
            render: (r) => (r.isPublished ? tCommon("yes") : tCommon("no")),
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
        title={isEditing ? t("edit") : t("add")}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveMutation.mutate();
          }}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label={t("key")}
              required
              disabled={isEditing}
              value={form.key}
              onChange={(e) => setForm({ ...form, key: e.target.value })}
              placeholder="hero"
            />
            <Input
              label={t("page")}
              required
              value={form.page}
              onChange={(e) => setForm({ ...form, page: e.target.value })}
            />
          </div>
          <Input
            label={t("title")}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <Input
            label={t("subtitle")}
            value={form.subtitle}
            onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
          />
          <div className="space-y-2">
            <Input
              label={t("mediaUrl")}
              value={form.mediaUrl}
              onChange={(e) => setForm({ ...form, mediaUrl: e.target.value })}
            />
            <ImageUpload
              folder="zero-brighter/cms"
              onUploaded={(asset) =>
                setForm({
                  ...form,
                  mediaUrl: asset.secureUrl,
                  mediaPublicId: asset.publicId,
                })
              }
            />
          </div>
          <Textarea
            label={t("contentJson")}
            rows={5}
            value={form.contentJson}
            onChange={(e) => setForm({ ...form, contentJson: e.target.value })}
          />
          <Checkbox
            label={t("published")}
            checked={form.isPublished}
            onChange={(val) => setForm({ ...form, isPublished: val })}
          />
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
