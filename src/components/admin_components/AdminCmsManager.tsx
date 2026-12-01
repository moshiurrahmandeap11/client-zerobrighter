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
import { DataTable } from "@/components/shared/DataTable";
import { ImageUpload } from "@/components/shared/ImageUpload";

export function AdminCmsManager() {
  const t = useTranslations("admin.cms");
  const qc = useQueryClient();

  const { data: sections = [] } = useQuery({
    queryKey: ["admin-cms"],
    queryFn: () => cmsService.getAllAdmin(),
  });

  const [open, setOpen] = useState(false);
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
      let parsedContent: Record<string, unknown> = {};
      try {
        parsedContent = JSON.parse(form.contentJson || "{}");
      } catch {
        throw new Error("Invalid JSON");
      }
      return cmsService.upsert(form.key, {
        page: form.page,
        title: form.title || null,
        subtitle: form.subtitle || null,
        mediaUrl: form.mediaUrl || null,
        mediaPublicId: form.mediaPublicId || null,
        content: parsedContent,
        isPublished: form.isPublished,
        sortOrder: Number(form.sortOrder) || 0,
      });
    },
    onSuccess: () => {
      toast.success("Saved");
      qc.invalidateQueries({ queryKey: ["admin-cms"] });
      setOpen(false);
    },
    onError: (err: Error) => toast.error(err.message || "Failed to save"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => cmsService.remove(id),
    onSuccess: () => {
      toast.success(t("confirmDelete"));
      qc.invalidateQueries({ queryKey: ["admin-cms"] });
    },
  });

  const openCreate = () => {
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
            render: (r) => (r.isPublished ? "Yes" : "No"),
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

      <Modal open={open} onClose={() => setOpen(false)} title={t("edit")}>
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
