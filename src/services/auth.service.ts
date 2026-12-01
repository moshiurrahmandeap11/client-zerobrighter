import apiClient, { setStoredAccessToken } from "@/lib/axios";
import { AdminUser, ApiResponse } from "@/types";

export const authService = {
  async login(payload: { email: string; password: string }) {
    const { data } = await apiClient.post<
      ApiResponse<{ admin: AdminUser; accessToken: string; refreshToken: string }>
    >("/admin/auth/login", payload);
    if (data.data?.accessToken) {
      setStoredAccessToken(data.data.accessToken);
    }
    return data.data;
  },

  async logout() {
    try {
      await apiClient.post("/admin/auth/logout");
    } finally {
      setStoredAccessToken(null);
    }
  },

  async getMe() {
    const { data } = await apiClient.get<ApiResponse<AdminUser>>("/admin/auth/me");
    return data.data;
  },
};
