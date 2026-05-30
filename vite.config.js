import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const leads = [];

function getBotReply(input) {
  const normalized = String(input || "").toLowerCase();

  if (normalized.includes("hello") || normalized.includes("hi")) {
    return "Hello! Welcome to AI Chat Agency. I can help with chatbots, WhatsApp automation, pricing, and onboarding.";
  }
  if (normalized.includes("price") || normalized.includes("cost") || normalized.includes("plan")) {
    return "Our plans start at ₹9,999/month for website chatbot + WhatsApp setup. Enterprise automation is custom quoted. Would you like a free consultation?";
  }
  if (normalized.includes("whatsapp")) {
    return "We integrate Meta WhatsApp Business Cloud API for automated replies, lead follow-ups, and broadcast campaigns (with opt-in).";
  }
  if (normalized.includes("ai") || normalized.includes("chatbot")) {
    return "We build AI chatbots trained on your business FAQs, product catalog, and support workflows — on your website and WhatsApp.";
  }
  if (normalized.includes("demo") || normalized.includes("book")) {
    return "Great! Share your name and phone number on the Contact page, or fill the form on Home. Our team will reach out within 24 hours.";
  }
  if (normalized.includes("support") || normalized.includes("help")) {
    return "I'm here to help! Ask about services, pricing, WhatsApp integration, or how to get started.";
  }

  return "Thanks for your message. Our team can help you set up AI chat + WhatsApp automation. Ask about pricing, services, or book a free consultation.";
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
    });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(payload));
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: "mock-agency-api",
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          if (!req.url?.startsWith("/api/")) return next();

          if (req.url === "/api/chat" && req.method === "POST") {
            try {
              const body = await readBody(req);
              sendJson(res, 200, { reply: getBotReply(body?.message) });
            } catch {
              sendJson(res, 500, { error: "Chat API failure" });
            }
            return;
          }

          if (req.url === "/api/leads" && req.method === "GET") {
            sendJson(res, 200, { leads: [...leads].sort((a, b) => b.createdAt - a.createdAt) });
            return;
          }

          if (req.url === "/api/leads" && req.method === "POST") {
            try {
              const body = await readBody(req);
              const lead = {
                id: crypto.randomUUID(),
                name: body.name || "",
                phone: body.phone || "",
                email: body.email || "",
                message: body.message || "",
                source: body.source || "website",
                status: "new",
                createdAt: Date.now()
              };
              leads.unshift(lead);
              sendJson(res, 201, { lead });
            } catch {
              sendJson(res, 500, { error: "Failed to save lead" });
            }
            return;
          }

          if (req.url === "/api/leads" && req.method === "DELETE") {
            leads.length = 0;
            sendJson(res, 200, { ok: true });
            return;
          }

          next();
        });
      }
    }
  ]
});
