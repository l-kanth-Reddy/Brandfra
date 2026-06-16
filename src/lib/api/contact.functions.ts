import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().max(80).optional().default(""),
  phone: z.string().trim().min(5).max(30),
  email: z.string().trim().email().max(255),
  company: z.string().trim().max(150).optional().default(""),
  message: z.string().trim().max(2000).optional().default(""),
  source: z.string().max(80).optional().default("website"),
});

const N8N_WEBHOOK = "https://brandfraweb.app.n8n.cloud/webhook/4a79bea1-7b43-45d7-9737-45a20ff7abab";

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => schema.parse(data))
  .handler(async ({ data }) => {
    try {
      const res = await fetch(N8N_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, submittedAt: new Date().toISOString() }),
      });
      if (!res.ok) {
        return { ok: false, error: `Webhook returned ${res.status}` };
      }
      return { ok: true };
    } catch (e) {
      return { ok: false, error: "Network error sending lead" };
    }
  });
