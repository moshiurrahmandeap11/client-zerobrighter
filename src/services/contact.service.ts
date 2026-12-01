import apiClient from "@/lib/axios";
import { ApiResponse, ContactStatus, ContactSubmission } from "@/types";

export interface CreateContactInput {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  serviceInterest?: string;
  subject: string;
  message: string;
}

export const contactService = {
  async submit(payload: CreateContactInput) {
    const { data } = await apiClient.post<ApiResponse<ContactSubmission>>(
      "/contact",
      payload
    );
    return data.data;
  },

  async getAll(statusFilter?: ContactStatus) {
    const { data } = await apiClient.get<ApiResponse<ContactSubmission[]>>(
      "/contact",
      {
        params: statusFilter ? { status: statusFilter } : undefined,
      }
    );
    return data.data;
  },

  async updateStatus(
    id: string,
    payload: { status: ContactStatus; adminNotes?: string }
  ) {
    const { data } = await apiClient.patch<ApiResponse<ContactSubmission>>(
      `/contact/${id}/status`,
      payload
    );
    return data.data;
  },

  async remove(id: string) {
    await apiClient.delete(`/contact/${id}`);
  },
};
