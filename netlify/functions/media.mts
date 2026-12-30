import crypto from "node:crypto";
import type { Config, Context } from "@netlify/functions";
import { requireAdmin } from "./lib/auth.mts";
import { getMediaStore } from "./lib/store.mts";

export default async (req: Request, context: Context) => {
  const mediaStore = getMediaStore();

  if (req.method === "GET") {
    const key = context.params?.key;
    if (!key) {
      return new Response("Missing media key", { status: 400 });
    }
    const entry = await mediaStore.getWithMetadata(key, { type: "arrayBuffer" });
    if (!entry) {
      return new Response("Not found", { status: 404 });
    }
    const contentType =
      (entry.metadata?.contentType as string) || "application/octet-stream";
    return new Response(entry.data, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  }

  if (req.method === "POST") {
    const admin = await requireAdmin(req);
    if (!admin) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
      const formData = await req.formData();
      const file = formData.get("file");
      if (!(file instanceof File)) {
        return Response.json({ error: "No file uploaded" }, { status: 400 });
      }
      if (file.size > 3 * 1024 * 1024) {
        return Response.json({ error: "File must be under 3MB" }, { status: 400 });
      }

      const ext = file.name.split(".").pop()?.toLowerCase() || "png";
      const key = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
      const buffer = await file.arrayBuffer();
      await mediaStore.set(key, buffer, {
        metadata: {
          contentType: file.type || "image/png",
          originalName: file.name,
        },
      });

      return Response.json({ url: `/api/media/${key}`, key }, { status: 201 });
    } catch (err) {
      console.error("Media upload error:", err);
      return Response.json({ error: "Failed to upload media" }, { status: 500 });
    }
  }

  return Response.json({ error: "Method not allowed" }, { status: 405 });
};

export const config: Config = {
  path: ["/api/media", "/api/media/:key"],
  method: ["GET", "POST"],
};
