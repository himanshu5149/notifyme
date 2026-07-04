import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";
import * as dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Email Transporter (Placeholder config)
  // In a real app, use VITE_EMAIL_USER/PASS from .env
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.example.com",
    port: Number(process.env.EMAIL_PORT) || 587,
    auth: {
      user: process.env.EMAIL_USER || "user@example.com",
      pass: process.env.EMAIL_PASS || "password",
    },
  });

  // API Route to send alert (Simulated)
  app.post("/api/send-alert", async (req, res) => {
    const { email, phone, productUrl, condition, price } = req.body;

    console.log(`[Alert System] Preparing a ${condition} alert for ${email} / ${phone}`);

    try {
      // Send Email
      if (email) {
        await transporter.sendMail({
          from: '"Notify Me" <alerts@notifyme.com>',
          to: email,
          subject: `Alert triggered: ${condition}!`,
          text: `Your alert for ${productUrl} has been triggered. The price is now ${price} or it is back in stock.`,
          html: `<p>Your alert for <b>${productUrl}</b> has been triggered.</p><p>Condition: ${condition}</p><p>Current Value: ${price || 'In Stock'}</p>`,
        });
      }

      // Simulate SMS
      if (phone) {
        console.log(`[SMS] Sending restock notification service alert to ${phone}`);
      }

      res.json({ success: true, message: "Alert sent successfully (simulated)" });
    } catch (error) {
      console.error("Failed to send alert:", error);
      res.status(500).json({ success: false, message: "Failed to send alert" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
