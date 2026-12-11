"use client";

import React from "react";
import Image from "next/image";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Copy, FileText, Film, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import toast from "react-hot-toast";
import { uploadService } from "@/services/upload.service";
import { formatBytes } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { ImageUpload } from "@/components/shared/ImageUpload";

export function AdminMediaManager() {
  const t = useTranslations("admin.media");
  const tCommon = useTranslations("admin.common");
  const qc = useQueryClient();

  const {
    data: assets = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["admin-media"],
    queryFn: () => uploadService.getAll(),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => uploadService.remove(id),
    onSuccess: () => {
      toast.success(tCommon("deleted"));
      qc.invalidateQueries({ queryKey: ["admin-media"] });
    },
    onError: () => toast.error(tCommon("deleteFailed")),
  });

  const handleDelete = (id: string) => {
    if (window.confirm(tCommon("confirmDelete"))) {
      deleteMutation.mutate(id);
    }
  };

  const copyUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success(t("copied"));
    } catch {
      toast.error(t("copyFailed"));
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-56" />
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-64 w-full" />
          ))}
        </div>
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
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-normal text-foreground">
            {t("heading")}
          </h1>
          <p className="mt-1 text-sm font-light text-muted-foreground">
            {t("hint")}
          </p>
        </div>
        <ImageUpload
          label={t("upload")}
          onUploaded={() => {
            qc.invalidateQueries({ queryKey: ["admin-media"] });
          }}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {assets.map((asset) => (
          <div
            key={asset.id}
            className="flex flex-col justify-between border border-border p-4"
          >
            <div>
              <div className="flex h-44 items-center justify-center overflow-hidden border border-border bg-muted">
                {asset.resourceType === "IMAGE" ? (
                  <Image
                    src={asset.secureUrl}
                    alt={asset.originalName || asset.publicId}
                    width={480}
                    height={320}
                    className="h-full w-full object-cover"
                  />
                ) : asset.resourceType === "VIDEO" ? (
                  <Film className="h-8 w-8 text-muted-foreground" />
                ) : (
                  <FileText className="h-8 w-8 text-muted-foreground" />
                )}
              </div>
              <p className="mt-3 truncate text-sm font-normal text-foreground">
                {asset.originalName || asset.publicId}
              </p>
              <p className="mt-1 text-xs font-light text-muted-foreground">
                {asset.format || asset.resourceType} • {formatBytes(asset.bytes)}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3">
              <Button
                size="sm"
                variant="outline"
                icon={<Copy className="h-3.5 w-3.5" />}
                onClick={() => copyUrl(asset.secureUrl)}
              >
                {t("copyUrl")}
              </Button>
              <Button
                size="icon"
                variant="outline"
                aria-label={t("delete")}
                onClick={() => handleDelete(asset.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
