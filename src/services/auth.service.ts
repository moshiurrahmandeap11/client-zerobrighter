import apiClient from "@/lib/axios";
import { AdminUser, ApiResponse } from "@/types";

export const authService = {
  async login(payload: { email: string; password: string }) {
    const { data } = await apiClient.post<ApiResponse<{ admin: AdminUser }>>(
      "/admin/auth/login",
      payload
    );
    return data.data;
  },

  async logout() {
    await apiClient.post("/admin/auth/logout");
  },

  async getMe() {
    const { data } = await apiClient.get<ApiResponse<AdminUser>>("/admin/auth/me");
    return data.data;
  },
};
