import type { Config, Context } from "@netlify/functions";
import {
  getOrSeedAdminUser,
  requireAdmin,
  updateAdminPassword,
  verifyPassword,
} from "./lib/auth.mts";

export default async (req: Request, _context: Context) => {
  const admin = await requireAdmin(req);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (req.method === "PUT") {
    try {
      const body = (await req.json()) as {
        currentPassword?: string;
        newPassword?: string;
      };
      if (!body.currentPassword || !body.newPassword) {
        return Response.json(
          { error: "Current password and new password are required." },
          { status: 400 }
        );
      }
      if (body.newPassword.length < 8) {
        return Response.json(
          { error: "New password must be at least 8 characters long." },
          { status: 400 }
        );
      }

      const user = await getOrSeedAdminUser();
      const valid = verifyPassword(body.currentPassword, user.passwordHash, user.salt);
      if (!valid) {
        return Response.json(
          { error: "Current password is incorrect." },
          { status: 400 }
        );
      }

      await updateAdminPassword(body.newPassword);
      return Response.json({ success: true, message: "Password updated successfully." });
    } catch {
      return Response.json({ error: "Failed to update password" }, { status: 500 });
    }
  }

  return Response.json({ error: "Method not allowed" }, { status: 405 });
};

export const config: Config = {
  path: "/api/admin/settings",
  method: ["PUT"],
};
