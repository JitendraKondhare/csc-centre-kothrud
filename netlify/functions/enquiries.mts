import crypto from "node:crypto";
import type { Config, Context } from "@netlify/functions";
import { getEnquiries, saveEnquiries, type EnquiryItem, type EnquiryStatus } from "./lib/store.mts";
import { requireAdmin } from "./lib/auth.mts";

const VALID_STATUSES: EnquiryStatus[] = ["New", "Contacted", "Completed"];

export default async (req: Request, _context: Context) => {
  if (req.method === "POST") {
    try {
      const body = (await req.json()) as Partial<EnquiryItem>;
      const customerName = (body.customerName || "").trim();
      const mobileNumber = (body.mobileNumber || "").replace(/\s+/g, "").trim();
      const serviceName = (body.serviceName || "").trim() || "General Enquiry";
      const message = (body.message || "").trim();

      if (customerName.length < 2 || customerName.length > 100) {
        return Response.json(
          { error: "कृपया वैध नाव प्रविष्ट करा (किमान २ अक्षरे)." },
          { status: 400 }
        );
      }

      const digits = mobileNumber.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 13) {
        return Response.json(
          { error: "कृपया वैध १०-अंकी मोबाईल नंबर प्रविष्ट करा." },
          { status: 400 }
        );
      }

      if (message.length > 1000) {
        return Response.json(
          { error: "संदेश १००० अक्षरांपेक्षा कमी असावा." },
          { status: 400 }
        );
      }

      const now = new Date().toISOString();
      const newEnquiry: EnquiryItem = {
        id: `enq-${crypto.randomUUID().slice(0, 8)}`,
        customerName,
        mobileNumber,
        serviceName,
        message,
        status: "New",
        createdAt: now,
        updatedAt: now,
      };

      const enquiries = await getEnquiries();
      enquiries.unshift(newEnquiry);
      await saveEnquiries(enquiries);

      return Response.json({ success: true, enquiry: newEnquiry }, { status: 201 });
    } catch (err) {
      console.error("POST /api/enquiries error:", err);
      return Response.json({ error: "चौकशी जतन करताना त्रुटी आली." }, { status: 500 });
    }
  }

  // Admin-only routes: GET, PATCH, DELETE
  const admin = await requireAdmin(req);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (req.method === "GET") {
    const enquiries = await getEnquiries();
    return Response.json({ enquiries });
  }

  if (req.method === "PATCH") {
    try {
      const body = (await req.json()) as { id?: string; status?: EnquiryStatus };
      if (!body.id || !body.status || !VALID_STATUSES.includes(body.status)) {
        return Response.json({ error: "Invalid enquiry ID or status" }, { status: 400 });
      }
      const enquiries = await getEnquiries();
      const idx = enquiries.findIndex((e) => e.id === body.id);
      if (idx === -1) {
        return Response.json({ error: "Enquiry not found" }, { status: 404 });
      }
      enquiries[idx] = {
        ...enquiries[idx],
        status: body.status,
        updatedAt: new Date().toISOString(),
      };
      await saveEnquiries(enquiries);
      return Response.json({ enquiry: enquiries[idx] });
    } catch {
      return Response.json({ error: "Failed to update enquiry" }, { status: 400 });
    }
  }

  if (req.method === "DELETE") {
    try {
      const url = new URL(req.url);
      const id = url.searchParams.get("id");
      if (!id) {
        return Response.json({ error: "Missing enquiry id" }, { status: 400 });
      }
      const enquiries = await getEnquiries();
      const filtered = enquiries.filter((e) => e.id !== id);
      await saveEnquiries(filtered);
      return Response.json({ success: true });
    } catch {
      return Response.json({ error: "Failed to delete enquiry" }, { status: 500 });
    }
  }

  return Response.json({ error: "Method not allowed" }, { status: 405 });
};

export const config: Config = {
  path: "/api/enquiries",
  method: ["GET", "POST", "PATCH", "DELETE"],
};
