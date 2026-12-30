import type { Config, Context } from "@netlify/functions";
import { buildLogoutCookieHeader } from "./lib/auth.mts";

export default async (req: Request, _context: Context) => {
  if (req.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Set-Cookie": buildLogoutCookieHeader(),
    },
  });
};

export const config: Config = {
  path: "/api/auth/logout",
  method: ["POST"],
};
