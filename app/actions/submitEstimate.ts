"use server";

import nodemailer from "nodemailer";

export type SubmitResult =
  | { success: true; message: string }
  | { success: false; error: string };

export async function submitEstimate(formData: FormData): Promise<SubmitResult> {
  // ── Honeypot check ──
  if (formData.get("website")) return { success: false, error: "Bot detected." };

  const name = (formData.get("name") as string)?.trim();
  const email = (formData.get("email") as string)?.trim();
  const phone = (formData.get("phone") as string)?.trim();
  const town = (formData.get("town") as string)?.trim();
  const address = (formData.get("address") as string)?.trim();
  const service = (formData.get("service") as string)?.trim();
  const description = (formData.get("description") as string)?.trim();
  const contactMethod = (formData.get("contactMethod") as string) || "email";
  const rawFiles = formData.getAll("files") as File[];
  const files = rawFiles.filter((f) => f.size > 0);

  // ── Validation ──
  if (!name || !email || !phone || !town || !service) {
    return { success: false, error: "Please fill in all required fields." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, error: "Please enter a valid email address." };
  }

  const toEmail = process.env.CONTACT_EMAIL || "tcaron146@gmail.com";

  // ── Dev mode: no SMTP credentials configured ──
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log("=== ESTIMATE REQUEST (dev mode — email not delivered) ===");
    console.log({ name, email, phone, town, address, service, description, contactMethod, attachments: files.map((f) => f.name) });
    console.log("=========================================================");
    return {
      success: false,
      error:
        "DEVELOPMENT MODE: Set SMTP_USER and SMTP_PASS in .env.local to enable email delivery. Your request was logged to the server console.",
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const attachments = await Promise.all(
      files.map(async (file) => ({
        filename: file.name,
        content: Buffer.from(await file.arrayBuffer()),
        contentType: file.type,
      }))
    );

    const body = `
New Estimate Request — TJC Painting & Finishing
================================================

Name:              ${name}
Email:             ${email}
Phone:             ${phone}
Town:              ${town}
Address:           ${address || "—"}
Service:           ${service}
Preferred Contact: ${contactMethod}

Project Description:
${description || "(none provided)"}

Attachments: ${attachments.length > 0 ? attachments.map((a) => a.filename).join(", ") : "None"}
    `.trim();

    await transporter.sendMail({
      from: `"TJC Painting Website" <${process.env.SMTP_USER}>`,
      to: toEmail,
      replyTo: email,
      subject: `Estimate Request — ${name} (${service})`,
      text: body,
      attachments,
    });

    return {
      success: true,
      message:
        "Thank you! Your request has been received. We'll be in touch within one business day.",
    };
  } catch (error) {
    console.error("Failed to send estimate email:", error);
    return {
      success: false,
      error:
        "There was a problem sending your request. Please try again or call us directly.",
    };
  }
}
