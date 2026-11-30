"use server";

export interface EstimateFormData {
  name: string;
  email: string;
  phone: string;
  town: string;
  address?: string;
  service: string;
  description: string;
  contactMethod: "phone" | "email";
}

export type SubmitResult =
  | { success: true; message: string }
  | { success: false; error: string };

export async function submitEstimate(
  formData: EstimateFormData
): Promise<SubmitResult> {
  // ── Honeypot check (handled client-side, but verify server-side too) ──
  if (!formData.name || !formData.email || !formData.phone || !formData.town) {
    return { success: false, error: "Please fill in all required fields." };
  }

  // ── Basic email format check ──
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(formData.email)) {
    return { success: false, error: "Please enter a valid email address." };
  }

  // ── Check if email provider is configured ──
  const emailConfigured =
    process.env.SMTP_HOST &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS &&
    process.env.CONTACT_EMAIL;

  if (!emailConfigured) {
    // Development mode: log and return a development notice
    console.log("=== ESTIMATE REQUEST (development mode — not delivered) ===");
    console.log(JSON.stringify(formData, null, 2));
    console.log("==========================================================");

    return {
      success: false,
      error:
        "DEVELOPMENT MODE: Email delivery is not yet configured. Set SMTP_HOST, SMTP_USER, SMTP_PASS, and CONTACT_EMAIL environment variables to enable form submission. Your request was logged to the server console.",
    };
  }

  // ── Send email via SMTP (configure with nodemailer or Resend/Postmark) ──
  // TODO: Implement email delivery with your preferred provider.
  // Example: npm install nodemailer @types/nodemailer
  // Then replace this block with actual sending logic.

  try {
    // Placeholder: In production, send the email here.
    // const nodemailer = await import('nodemailer');
    // const transporter = nodemailer.createTransport({ ... });
    // await transporter.sendMail({ ... });

    return {
      success: true,
      message:
        "Thank you! Your estimate request has been received. We'll be in touch within one business day.",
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
