"use client";

import React, { useRef, useState } from "react";
import { Upload } from "lucide-react";
import toast from "react-hot-toast";
import { uploadService } from "@/services/upload.service";
import { Button } from "@/components/ui/Button";
import { MediaAsset } from "@/types";

export function ImageUpload({
  onUploaded,
  folder = "zero-brighter",
  label = "Upload file",
}: {
  onUploaded: (asset: MediaAsset) => void;
  folder?: string;
  label?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      const asset = await uploadService.uploadFile(file, folder);
      toast.success("Uploaded");
      onUploaded(asset);
    } catch {
      toast.error("Upload failed");
    } finally {
      setLoading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        onChange={handleFileChange}
        className="hidden"
      />
      <Button
        type="button"
        variant="outline"
        size="sm"
        loading={loading}
        icon={!loading ? <Upload className="h-4 w-4" /> : undefined}
        onClick={() => inputRef.current?.click()}
      >
        {label}
      </Button>
    </div>
  );
}
