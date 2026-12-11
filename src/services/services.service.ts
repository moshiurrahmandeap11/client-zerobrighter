import apiClient from "@/lib/axios";
import { ApiResponse, ServiceItem } from "@/types";

export const servicesService = {
  async getPublic(featured?: boolean) {
    const { data } = await apiClient.get<ApiResponse<ServiceItem[]>>("/services", {
      params: featured !== undefined ? { featured } : undefined,
    });
    return data.data;
  },

  async getBySlugOrId(slugOrId: string) {
    const { data } = await apiClient.get<ApiResponse<ServiceItem>>(
      `/services/${encodeURIComponent(slugOrId)}`
    );
    return data.data;
  },

  async getAllAdmin() {
    const { data } = await apiClient.get<ApiResponse<ServiceItem[]>>(
      "/services/admin/all"
    );
    return data.data;
  },

  async create(payload: Partial<ServiceItem>) {
    const { data } = await apiClient.post<ApiResponse<ServiceItem>>(
      "/services",
      payload
    );
    return data.data;
  },

  async update(id: string, payload: Partial<ServiceItem>) {
    const { data } = await apiClient.patch<ApiResponse<ServiceItem>>(
      `/services/${encodeURIComponent(id)}`,
      payload
    );
    return data.data;
  },

  async remove(id: string) {
    await apiClient.delete(`/services/${encodeURIComponent(id)}`);
  },
};
