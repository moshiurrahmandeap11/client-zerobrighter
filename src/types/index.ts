export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  isActive?: boolean;
  lastLoginAt?: string | null;
}

export interface CmsSection {
  id: string;
  key: string;
  page: string;
  title: string | null;
  subtitle: string | null;
  content: Record<string, unknown>;
  mediaUrl: string | null;
  mediaPublicId: string | null;
  isPublished: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  shortDescription: string | null;
  description: string;
  iconUrl: string | null;
  coverImageUrl: string | null;
  coverPublicId: string | null;
  features: string[];
  priceLabel: string | null;
  isFeatured: boolean;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export type ContactStatus = "NEW" | "IN_PROGRESS" | "RESOLVED" | "ARCHIVED";

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  serviceInterest: string | null;
  subject: string;
  message: string;
  status: ContactStatus;
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface MediaAsset {
  id: string;
  publicId: string;
  url: string;
  secureUrl: string;
  resourceType: "IMAGE" | "VIDEO" | "RAW";
  format: string | null;
  bytes: number | null;
  width: number | null;
  height: number | null;
  folder: string | null;
  originalName: string | null;
  createdAt: string;
}
