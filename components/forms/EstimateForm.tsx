"use client";

import { useState } from "react";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { submitEstimate } from "@/app/actions/submitEstimate";
import { SERVICES } from "@/lib/constants";

type FormState = "idle" | "loading" | "success" | "error";

const MAX_FILE_BYTES = 20 * 1024 * 1024; // 20 MB per file
const MAX_TOTAL_BYTES = 40 * 1024 * 1024; // 40 MB total

export default function EstimateForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [selectedFileNames, setSelectedFileNames] = useState<string[]>([]);
  const [fileError, setFileError] = useState("");

  function validate(data: FormData): Record<string, string> {
    const e: Record<string, string> = {};
    if (!data.get("name")) e.name = "Name is required.";
    if (!data.get("email")) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.get("email") as string))
      e.email = "Please enter a valid email address.";
    if (!data.get("phone")) e.phone = "Phone number is required.";
    if (!data.get("town")) e.town = "Town is required.";
    if (!data.get("service")) e.service = "Please select a service.";
    return e;
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    setFileError("");
    setSelectedFileNames([]);

    if (files.length === 0) return;

    const oversized = files.find((f) => f.size > MAX_FILE_BYTES);
    if (oversized) {
      setFileError(`${oversized.name} exceeds the 20 MB per-file limit.`);
      e.target.value = "";
      return;
    }

    const total = files.reduce((sum, f) => sum + f.size, 0);
    if (total > MAX_TOTAL_BYTES) {
      setFileError("Total file size must be under 40 MB.");
      e.target.value = "";
      return;
    }

    setSelectedFileNames(files.map((f) => f.name));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // ── Honeypot check ──
    const form = e.currentTarget;
    const honeypot = (form.elements.namedItem("website") as HTMLInputElement)?.value;
    if (honeypot) return;

    const data = new FormData(form);
    const validationErrors = validate(data);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    if (fileError) return;

    setErrors({});
    setState("loading");

    const result = await submitEstimate(data);

    if (result.success) {
      setState("success");
      setMessage(result.message);
      form.reset();
      setSelectedFileNames([]);
    } else {
      setState("error");
      setMessage(result.error);
    }
  }

  if (state === "success") {
    return (
      <div className="bg-sage/20 border border-sage rounded-sm p-8 text-center">
        <CheckCircle size={40} className="text-sage-dark mx-auto mb-4" />
        <h3 className="font-serif text-2xl text-navy mb-2">Request Received</h3>
        <p className="text-slate-600 text-sm leading-relaxed max-w-md mx-auto">{message}</p>
        <button
          onClick={() => setState("idle")}
          className="mt-6 text-sm text-navy underline hover:no-underline cursor-pointer"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* ── Honeypot (hidden from users, visible to bots) ── */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
        autoComplete="off"
      />

      {/* ── Error banner ── */}
      {state === "error" && (
        <div className="bg-red-50 border border-red-200 rounded-sm p-4 flex items-start gap-3">
          <AlertCircle size={18} className="text-red-500 mt-0.5 shrink-0" />
          <p className="text-sm text-red-700 leading-relaxed">{message}</p>
        </div>
      )}

      {/* ── Row 1: Name + Email ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-navy mb-1.5">
            Full Name <span className="text-red-500" aria-label="required">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            className={`w-full px-4 py-3 border rounded-sm text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-powder transition-colors ${
              errors.name ? "border-red-400" : "border-slate-200 hover:border-slate-300"
            }`}
            placeholder="Jane Smith"
          />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-navy mb-1.5">
            Email Address <span className="text-red-500" aria-label="required">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={`w-full px-4 py-3 border rounded-sm text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-powder transition-colors ${
              errors.email ? "border-red-400" : "border-slate-200 hover:border-slate-300"
            }`}
            placeholder="jane@example.com"
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>
      </div>

      {/* ── Row 2: Phone + Town ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-navy mb-1.5">
            Phone Number <span className="text-red-500" aria-label="required">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={`w-full px-4 py-3 border rounded-sm text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-powder transition-colors ${
              errors.phone ? "border-red-400" : "border-slate-200 hover:border-slate-300"
            }`}
            placeholder="(978) 555-0100"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="town" className="block text-sm font-semibold text-navy mb-1.5">
            Property Town <span className="text-red-500" aria-label="required">*</span>
          </label>
          <input
            id="town"
            name="town"
            type="text"
            className={`w-full px-4 py-3 border rounded-sm text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-powder transition-colors ${
              errors.town ? "border-red-400" : "border-slate-200 hover:border-slate-300"
            }`}
            placeholder="Ipswich, MA"
          />
          {errors.town && <p className="mt-1 text-xs text-red-600">{errors.town}</p>}
        </div>
      </div>

      {/* ── Property address (optional) ── */}
      <div>
        <label htmlFor="address" className="block text-sm font-semibold text-navy mb-1.5">
          Property Address <span className="text-xs font-normal text-slate-400">(optional)</span>
        </label>
        <input
          id="address"
          name="address"
          type="text"
          autoComplete="street-address"
          className="w-full px-4 py-3 border border-slate-200 hover:border-slate-300 rounded-sm text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-powder transition-colors"
          placeholder="123 Main St"
        />
      </div>

      {/* ── Service ── */}
      <div>
        <label htmlFor="service" className="block text-sm font-semibold text-navy mb-1.5">
          Service Requested <span className="text-red-500" aria-label="required">*</span>
        </label>
        <select
          id="service"
          name="service"
          className={`w-full px-4 py-3 border rounded-sm text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-powder transition-colors cursor-pointer ${
            errors.service ? "border-red-400" : "border-slate-200 hover:border-slate-300"
          }`}
          defaultValue=""
        >
          <option value="" disabled>Select a service…</option>
          {SERVICES.map((s) => (
            <option key={s.id} value={s.name}>{s.name}</option>
          ))}
          <option value="Multiple Services">Multiple Services</option>
          <option value="Not sure yet">Not sure yet — need advice</option>
        </select>
        {errors.service && <p className="mt-1 text-xs text-red-600">{errors.service}</p>}
      </div>

      {/* ── Project description ── */}
      <div>
        <label htmlFor="description" className="block text-sm font-semibold text-navy mb-1.5">
          Project Description <span className="text-xs font-normal text-slate-400">(helpful but not required)</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          className="w-full px-4 py-3 border border-slate-200 hover:border-slate-300 rounded-sm text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-powder transition-colors resize-y"
          placeholder="Tell us a bit about your project — size of the space, current condition, your timeline, any other details that would help us prepare for the visit."
        />
      </div>

      {/* ── Photos / Videos ── */}
      <div>
        <label htmlFor="files" className="block text-sm font-semibold text-navy mb-1.5">
          Photos / Videos{" "}
          <span className="text-xs font-normal text-slate-400">(optional — 20 MB per file, 40 MB total)</span>
        </label>
        <input
          id="files"
          name="files"
          type="file"
          multiple
          accept=".jpg,.jpeg,.png,.heic,.heif,.webp,.mp4,.mov,image/*,video/*"
          onChange={handleFileChange}
          className="w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border-0 file:text-sm file:font-semibold file:bg-cream file:text-navy hover:file:bg-cream-dark cursor-pointer"
        />
        {fileError && <p className="mt-1 text-xs text-red-600">{fileError}</p>}
        {selectedFileNames.length > 0 && (
          <ul className="mt-2 space-y-0.5">
            {selectedFileNames.map((name, i) => (
              <li key={i} className="text-xs text-slate-500 truncate">{name}</li>
            ))}
          </ul>
        )}
      </div>

      {/* ── Preferred contact method ── */}
      <fieldset>
        <legend className="block text-sm font-semibold text-navy mb-3">
          Preferred Contact Method
        </legend>
        <div className="flex flex-wrap gap-4">
          {(["email", "phone"] as const).map((method) => (
            <label key={method} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="contactMethod"
                value={method}
                defaultChecked={method === "email"}
                className="accent-navy"
              />
              <span className="text-sm text-slate-700 capitalize">{method}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* ── Submit ── */}
      <div>
        <button
          type="submit"
          disabled={state === "loading"}
          className="inline-flex items-center gap-2 bg-navy text-white font-semibold px-8 py-4 rounded-sm hover:bg-navy-light transition-colors text-base disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer w-full sm:w-auto justify-center"
        >
          {state === "loading" ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Sending…
            </>
          ) : (
            "Submit Estimate Request"
          )}
        </button>
        <p className="mt-3 text-xs text-slate-400">We respond within one business day.</p>
      </div>
    </form>
  );
}
