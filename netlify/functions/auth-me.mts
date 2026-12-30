import type { Config, Context } from "@netlify/functions";
import { requireAdmin } from "./lib/auth.mts";

export default async (req: Request, _context: Context) => {
  if (req.method !== "GET") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  const admin = await requireAdmin(req);
  if (!admin) {
    return Response.json({ authenticated: false }, { status: 401 });
  }

  return Response.json({ authenticated: true, email: admin.email });
};

export const config: Config = {
  path: "/api/auth/me",
  method: ["GET"],
};
