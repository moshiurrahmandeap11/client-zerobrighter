import apiClient from "@/lib/axios";
import { ApiResponse, CmsSection } from "@/types";

export const cmsService = {
  async getPublished(page?: string) {
    const { data } = await apiClient.get<ApiResponse<CmsSection[]>>("/cms", {
      params: page ? { page } : undefined,
    });
    return data.data;
  },

  async getAllAdmin() {
    const { data } = await apiClient.get<ApiResponse<CmsSection[]>>("/cms/admin/all");
    return data.data;
  },

  async upsert(
    key: string,
    payload: Partial<
      Pick<
        CmsSection,
        "page" | "title" | "subtitle" | "content" | "mediaUrl" | "mediaPublicId" | "isPublished" | "sortOrder"
      >
    >
  ) {
    const { data } = await apiClient.put<ApiResponse<CmsSection>>(
      `/cms/${encodeURIComponent(key)}`,
      payload
    );
    return data.data;
  },

  async remove(id: string) {
    await apiClient.delete(`/cms/${encodeURIComponent(id)}`);
  },
};
