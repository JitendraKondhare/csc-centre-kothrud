import type { Config, Context } from "@netlify/functions";
import {
  getCategories,
  getServices,
  getSiteContent,
  getBanners,
  getSeoSettings,
} from "./lib/store.mts";

export default async (req: Request, _context: Context) => {
  if (req.method !== "GET") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  try {
    const [categories, services, siteContent, banners, seo] = await Promise.all([
      getCategories(),
      getServices(),
      getSiteContent(),
      getBanners(),
      getSeoSettings(),
    ]);

    const activeServices = services
      .filter((s) => s.isActive)
      .sort((a, b) => a.order - b.order);

    const enabledBanners = banners.filter((b) => b.isEnabled);

    return Response.json(
      {
        categories: [...categories].sort((a, b) => a.order - b.order),
        services: activeServices,
        siteContent,
        banners: enabledBanners,
        seo,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (err) {
    console.error("public-data error:", err);
    return Response.json({ error: "Failed to load site data" }, { status: 500 });
  }
};

export const config: Config = {
  path: "/api/public-data",
  method: ["GET"],
};
