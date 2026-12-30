import type { Config, Context } from "@netlify/functions";
import {
  buildSessionCookieHeader,
  createSessionToken,
  getOrSeedAdminUser,
  verifyPassword,
} from "./lib/auth.mts";

export default async (req: Request, _context: Context) => {
  if (req.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  try {
    const body = (await req.json()) as { email?: string; password?: string };
    const email = (body.email || "").trim().toLowerCase();
    const password = body.password || "";

    if (!email || !password) {
      return Response.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const admin = await getOrSeedAdminUser();
    if (!admin) {
      return Response.json(
        { error: "Owner administrator is not configured. Set ADMIN_EMAIL and ADMIN_INITIAL_PASSWORD." },
        { status: 503 }
      );
    }
    const emailMatches = email === admin.email.toLowerCase();
    const passwordMatches = verifyPassword(password, admin.passwordHash, admin.salt);

    if (!emailMatches || !passwordMatches) {
      return Response.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = createSessionToken(admin.email);
    const isProd = req.url.startsWith("https://");
    const cookieHeader = buildSessionCookieHeader(token, isProd);

    return new Response(
      JSON.stringify({ authenticated: true, email: admin.email }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Set-Cookie": cookieHeader,
        },
      }
    );
  } catch (err) {
    console.error("Login error:", err);
    return Response.json({ error: "Login failed" }, { status: 500 });
  }
};

export const config: Config = {
  path: "/api/auth/login",
  method: ["POST"],
};
