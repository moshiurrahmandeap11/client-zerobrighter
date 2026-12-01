import apiClient from "@/lib/axios";
import { ApiResponse, MediaAsset } from "@/types";

export const uploadService = {
  async uploadFile(file: File, folder = "zero-brighter") {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    const { data } = await apiClient.post<ApiResponse<MediaAsset>>(
      "/uploads",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return data.data;
  },

  async getAll() {
    const { data } = await apiClient.get<ApiResponse<MediaAsset[]>>("/uploads");
    return data.data;
  },

  async remove(id: string) {
    await apiClient.delete(`/uploads/${id}`);
  },
};
