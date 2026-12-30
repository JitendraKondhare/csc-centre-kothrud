import crypto from "node:crypto";
import type { Config, Context } from "@netlify/functions";
import { requireAdmin } from "./lib/auth.mts";
import {
  getCategories,
  getServices,
  saveServices,
  type ServiceItem,
} from "./lib/store.mts";

export default async (req: Request, _context: Context) => {
  const admin = await requireAdmin(req);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (req.method === "GET") {
    const [categories, services] = await Promise.all([getCategories(), getServices()]);
    return Response.json({
      categories: [...categories].sort((a, b) => a.order - b.order),
      services: [...services].sort((a, b) => a.order - b.order),
    });
  }

  if (req.method === "POST") {
    try {
      const body = (await req.json()) as Partial<ServiceItem>;
      if (!body.nameEn?.trim() || !body.nameMr?.trim() || !body.categoryId) {
        return Response.json(
          { error: "Marathi name, English name, and category are required." },
          { status: 400 }
        );
      }

      const services = await getServices();
      const maxOrder = services.reduce((max, s) => Math.max(max, s.order), 0);
      const newService: ServiceItem = {
        id: `srv-${crypto.randomUUID().slice(0, 8)}`,
        categoryId: body.categoryId,
        nameEn: body.nameEn.trim(),
        nameMr: body.nameMr.trim(),
        descriptionMr: (body.descriptionMr || "").trim(),
        descriptionEn: (body.descriptionEn || "").trim(),
        documentsRequired: Array.isArray(body.documentsRequired)
          ? body.documentsRequired.filter((d) => d.trim().length > 0)
          : [],
        iconName: body.iconName || "FileText",
        imageUrl: body.imageUrl || "",
        whatsappMessage:
          (body.whatsappMessage || "").trim() ||
          `नमस्कार, मला ${body.nameEn.trim()} (${body.nameMr.trim()}) या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.`,
        isActive: body.isActive ?? true,
        order: typeof body.order === "number" ? body.order : maxOrder + 1,
        isPopular: Boolean(body.isPopular),
      };

      services.push(newService);
      await saveServices(services);
      return Response.json({ service: newService }, { status: 201 });
    } catch {
      return Response.json({ error: "Failed to create service" }, { status: 400 });
    }
  }

  if (req.method === "PUT") {
    try {
      const body = (await req.json()) as Partial<ServiceItem> & {
        reorder?: Array<{ id: string; order: number }>;
      };

      const services = await getServices();

      // Bulk reorder support
      if (Array.isArray(body.reorder)) {
        const orderMap = new Map(body.reorder.map((r) => [r.id, r.order]));
        const updated = services.map((s) =>
          orderMap.has(s.id) ? { ...s, order: orderMap.get(s.id)! } : s
        );
        updated.sort((a, b) => a.order - b.order);
        await saveServices(updated);
        return Response.json({ services: updated });
      }

      if (!body.id) {
        return Response.json({ error: "Service ID is required" }, { status: 400 });
      }

      const idx = services.findIndex((s) => s.id === body.id);
      if (idx === -1) {
        return Response.json({ error: "Service not found" }, { status: 404 });
      }

      const current = services[idx];
      services[idx] = {
        ...current,
        ...body,
        id: current.id,
        nameEn: (body.nameEn ?? current.nameEn).trim(),
        nameMr: (body.nameMr ?? current.nameMr).trim(),
        descriptionMr: (body.descriptionMr ?? current.descriptionMr).trim(),
        descriptionEn: (body.descriptionEn ?? current.descriptionEn).trim(),
        whatsappMessage: (body.whatsappMessage ?? current.whatsappMessage).trim(),
      };

      await saveServices(services);
      return Response.json({ service: services[idx] });
    } catch {
      return Response.json({ error: "Failed to update service" }, { status: 400 });
    }
  }

  if (req.method === "DELETE") {
    const url = new URL(req.url);
    const id = url.searchParams.get("id");
    if (!id) {
      return Response.json({ error: "Missing service id" }, { status: 400 });
    }
    const services = await getServices();
    const filtered = services.filter((s) => s.id !== id);
    await saveServices(filtered);
    return Response.json({ success: true });
  }

  return Response.json({ error: "Method not allowed" }, { status: 405 });
};

export const config: Config = {
  path: "/api/admin/services",
  method: ["GET", "POST", "PUT", "DELETE"],
};
