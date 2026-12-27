const SERVER_API_URL =
  process.env.INTERNAL_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:40000/api/v1";

const CLIENT_API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:40000/api/v1";

export function getApiBaseUrl(): string {
  return typeof window === "undefined" ? SERVER_API_URL : CLIENT_API_URL;
}

export function getStoredToken(): string | null {
  if (typeof window !== "undefined") {
    // მოვაშოროთ ძველი localStorage ტოკენი (ავტორიზაცია მხოლოდ HttpOnly Cookie-ით ხდება)
    window.localStorage.removeItem("sp_access_token");
  }
  return null;
}

export function setStoredToken(_token: string | null) {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem("sp_access_token");
  }
}

export async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit & { revalidate?: number }
): Promise<T> {
  const { revalidate, ...fetchOptions } = options || {};

  const res = await fetch(`${getApiBaseUrl()}${endpoint}`, {
    ...fetchOptions,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(fetchOptions.headers || {}),
    },
    ...(revalidate !== undefined ? { next: { revalidate } } : {}),
  });

  if (!res.ok) {
    let errMsg = `API შეცდომა (${res.status})`;
    try {
      const errBody = (await res.json()) as { message?: string | string[] };
      if (errBody?.message) {
        errMsg = Array.isArray(errBody.message)
          ? errBody.message.join(", ")
          : errBody.message;
      }
    } catch {
      // ignore json parse error
    }
    throw new Error(errMsg);
  }

  return res.json() as Promise<T>;
}

export interface HeroSlideOverride {
  id: string;
  image: string;
  captionGe: string;
  captionEn: string;
}

export interface UploadedMediaAsset {
  id: string;
  fileKey: string;
  publicUrl?: string | null;
  fileName: string;
  mimeType: string;
  category: string;
  sectorKey?: string | null;
}

export async function uploadAdminMedia(
  file: File,
  category?: "HERO_SLIDE" | "SECTOR_VIDEO" | "PAGE_IMAGE" | "NEWS_COVER" | "GENERAL",
  sectorKey?: string
): Promise<UploadedMediaAsset> {
  const formData = new FormData();
  formData.append("file", file);
  if (category) formData.append("category", category);
  if (sectorKey) formData.append("sectorKey", sectorKey);

  const res = await fetch(`${getApiBaseUrl()}/media/admin/upload`, {
    method: "POST",
    credentials: "include",
    body: formData,
  });

  if (!res.ok) {
    let errMsg = `ატვირთვის შეცდომა (${res.status})`;
    try {
      const errBody = (await res.json()) as { message?: string | string[] };
      if (errBody?.message) {
        errMsg = Array.isArray(errBody.message)
          ? errBody.message.join(", ")
          : errBody.message;
      }
    } catch {
      // ignore
    }
    throw new Error(errMsg);
  }

  const json = (await res.json()) as { ok: boolean; data: UploadedMediaAsset };
  return json.data;
}

export function isVideoUrl(url?: string | null): boolean {
  if (!url) return false;
  return /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url.trim());
}

export interface PublicSiteSettings {
  show_projects?: boolean;
  festive_snow?: boolean;
  hero_slides?: HeroSlideOverride[];
  sector_videos?: Record<string, string>;
  industry_media?: Record<string, string>;
  marketing_widgets?: {
    ga4Id?: string;
    gtmId?: string;
    metaPixelId?: string;
    chatProvider?: string;
    crispWebsiteId?: string;
    floatingContactEnabled?: boolean;
  };
}

export async function fetchPublicSettingsSafe(
  fallbackShowProjects = false
): Promise<PublicSiteSettings> {
  try {
    const res = await apiFetch<{ ok: boolean; data: PublicSiteSettings }>(
      "/cms/settings",
      { revalidate: 30 }
    );
    return res.data || { show_projects: fallbackShowProjects };
  } catch {
    return { show_projects: fallbackShowProjects };
  }
}
