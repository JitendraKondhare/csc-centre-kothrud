import type { Config, Context } from "@netlify/functions";
import { requireAdmin } from "./lib/auth.mts";
import { getEnquiries, getServices } from "./lib/store.mts";

export default async (req: Request, _context: Context) => {
  if (req.method !== "GET") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  const admin = await requireAdmin(req);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [enquiries, services] = await Promise.all([getEnquiries(), getServices()]);

  const newEnquiries = enquiries.filter((e) => e.status === "New").length;
  const activeServices = services.filter((s) => s.isActive).length;

  return Response.json({
    totalEnquiries: enquiries.length,
    newEnquiries,
    totalServices: services.length,
    activeServices,
    recentEnquiries: enquiries.slice(0, 6),
  });
};

export const config: Config = {
  path: "/api/admin/overview",
  method: ["GET"],
};
