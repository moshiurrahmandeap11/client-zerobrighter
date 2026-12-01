"use client";

import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Eye, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import toast from "react-hot-toast";
import { contactService } from "@/services/contact.service";
import { ContactStatus, ContactSubmission } from "@/types";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Modal } from "@/components/ui/Modal";
import { DataTable } from "@/components/shared/DataTable";

const STATUS_OPTIONS = [
  { value: "NEW", label: "New" },
  { value: "IN_PROGRESS", label: "In progress" },
  { value: "RESOLVED", label: "Resolved" },
  { value: "ARCHIVED", label: "Archived" },
];

export function AdminContactsManager() {
  const t = useTranslations("admin.contacts");
  const qc = useQueryClient();
  const [filterStatus, setFilterStatus] = useState<string>("");
  const [selected, setSelected] = useState<ContactSubmission | null>(null);
  const [editStatus, setEditStatus] = useState<ContactStatus>("NEW");
  const [adminNotes, setAdminNotes] = useState("");

  const { data: contacts = [] } = useQuery({
    queryKey: ["admin-contacts", filterStatus],
    queryFn: () =>
      contactService.getAll(
        filterStatus ? (filterStatus as ContactStatus) : undefined
      ),
  });

  const updateMutation = useMutation({
    mutationFn: () =>
      contactService.updateStatus(selected!.id, {
        status: editStatus,
        adminNotes,
      }),
    onSuccess: () => {
      toast.success("Updated");
      qc.invalidateQueries({ queryKey: ["admin-contacts"] });
      setSelected(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => contactService.remove(id),
    onSuccess: () => {
      toast.success("Deleted");
      qc.invalidateQueries({ queryKey: ["admin-contacts"] });
    },
  });

  const openItem = (item: ContactSubmission) => {
    setSelected(item);
    setEditStatus(item.status);
    setAdminNotes(item.adminNotes || "");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="text-2xl font-normal text-foreground">{t("heading")}</h1>
        <div className="w-full sm:w-56">
          <Select
            options={STATUS_OPTIONS}
            placeholder={t("allStatuses")}
            value={filterStatus}
            onChange={(value) => setFilterStatus(value)}
          />
        </div>
      </div>

      <DataTable
        rows={contacts}
        emptyMessage={t("empty")}
        columns={[
          { key: "name", header: "Name", render: (r) => r.name },
          { key: "email", header: "Email", render: (r) => r.email },
          { key: "subject", header: "Subject", render: (r) => r.subject },
          { key: "status", header: t("status"), render: (r) => r.status },
          {
            key: "actions",
            header: "",
            render: (r) => (
              <div className="flex justify-end gap-2">
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => openItem(r)}
                >
                  <Eye className="h-4 w-4" />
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
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.subject || ""}
      >
        {selected && (
          <div className="space-y-4 text-sm">
            <div className="space-y-1 border-b border-border pb-4 font-light text-muted-foreground">
              <p className="text-foreground">
                {selected.name} ({selected.email})
              </p>
              {selected.phone && <p>{selected.phone}</p>}
              {selected.company && <p>{selected.company}</p>}
              {selected.serviceInterest && <p>{selected.serviceInterest}</p>}
            </div>
            <p className="whitespace-pre-line leading-relaxed font-light text-foreground">
              {selected.message}
            </p>
            <Select
              label={t("status")}
              options={STATUS_OPTIONS}
              value={editStatus}
              onChange={(value) => setEditStatus(value as ContactStatus)}
            />
            <Textarea
              label={t("notes")}
              rows={3}
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
            />
            <div className="flex justify-end pt-2">
              <Button
                loading={updateMutation.isPending}
                onClick={() => updateMutation.mutate()}
              >
                {t("save")}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
