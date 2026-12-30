import type { Config, Context } from "@netlify/functions";
import { requireAdmin } from "./lib/auth.mts";
import {
  getBanners,
  getSeoSettings,
  getSiteContent,
  saveBanners,
  saveSeoSettings,
  saveSiteContent,
  type BannerItem,
  type SeoSettings,
  type SiteContent,
} from "./lib/store.mts";

export default async (req: Request, _context: Context) => {
  const admin = await requireAdmin(req);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (req.method === "GET") {
    const [siteContent, banners, seo] = await Promise.all([
      getSiteContent(),
      getBanners(),
      getSeoSettings(),
    ]);
    return Response.json({ siteContent, banners, seo });
  }

  if (req.method === "PUT") {
    try {
      const body = (await req.json()) as {
        siteContent?: SiteContent;
        banners?: BannerItem[];
        seo?: SeoSettings;
      };

      if (body.siteContent) {
        await saveSiteContent(body.siteContent);
      }
      if (body.banners) {
        await saveBanners(body.banners);
      }
      if (body.seo) {
        await saveSeoSettings(body.seo);
      }

      const [siteContent, banners, seo] = await Promise.all([
        getSiteContent(),
        getBanners(),
        getSeoSettings(),
      ]);
      return Response.json({ success: true, siteContent, banners, seo });
    } catch {
      return Response.json({ error: "Failed to save content" }, { status: 400 });
    }
  }

  return Response.json({ error: "Method not allowed" }, { status: 405 });
};

export const config: Config = {
  path: "/api/admin/content",
  method: ["GET", "PUT"],
};
