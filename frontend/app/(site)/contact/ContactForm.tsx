"use client";

import { useState, useId } from "react";
import Button from "@/components/ui/Button";

interface Field {
  id: string;
  label: string;
  type: "text" | "email" | "tel" | "select" | "textarea";
  required?: boolean;
  options?: string[];
  placeholder?: string;
  autoComplete?: string;
}

const fields: Field[] = [
  { id: "name",       label: "Full Name",        type: "text",     required: true, placeholder: "Jane Smith",               autoComplete: "name"  },
  { id: "email",      label: "Email Address",    type: "email",    required: true, placeholder: "jane@example.com",          autoComplete: "email" },
  { id: "phone",      label: "Phone (optional)", type: "tel",      placeholder: "(555) 000-0000",                           autoComplete: "tel"   },
  { id: "department", label: "Department",       type: "select",   required: true,
    options: ["General Inquiry","Public Works","Parks & Recreation","Planning & Zoning","Police (non-emergency)","Finance & Budget","City Clerk","Other"] },
  { id: "message",    label: "Message",          type: "textarea", required: true, placeholder: "Describe your inquiry…" },
];

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status,  setStatus]  = useState<Status>("idle");
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [values,  setValues]  = useState<Record<string, string>>({});
  const formId = useId();

  const handleChange = (id: string, value: string) => {
    setValues((v) => ({ ...v, [id]: value }));
  };

  const handleBlur = (id: string) => {
    setTouched((t) => ({ ...t, [id]: true }));
  };

  const validate = () =>
    fields
      .filter((f) => f.required)
      .every((f) => (values[f.id] ?? "").trim().length > 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(Object.fromEntries(fields.map((f) => [f.id, true])));
    if (!validate()) return;

    setStatus("submitting");
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("success");
  };

  if (status === "success") {
    return (
      <div
        className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center"
        role="status"
        aria-live="polite"
      >
        <div className="text-4xl mb-3" aria-hidden="true">✅</div>
        <h3 className="text-xl font-bold text-green-900 mb-2">Message Sent!</h3>
        <p className="text-green-700 text-sm">
          Thank you for contacting us. A city staff member will respond within 2 business days.
        </p>
        <Button
          variant="secondary"
          className="mt-5"
          onClick={() => { setStatus("idle"); setValues({}); setTouched({}); }}
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Contact City Hall form"
      className="space-y-5"
    >
      {fields.map((field) => {
        const hasError = touched[field.id] && field.required && !(values[field.id] ?? "").trim();
        const inputId  = `${formId}-${field.id}`;
        const errorId  = `${inputId}-error`;

        const baseInput = [
          "w-full px-4 py-2.5 text-sm border rounded-lg bg-white text-slate-900",
          "placeholder:text-slate-400 transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-600 focus-visible:border-civic-600",
          hasError ? "border-red-400 bg-red-50" : "border-slate-300",
        ].join(" ");

        return (
          <div key={field.id}>
            <label
              htmlFor={inputId}
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              {field.label}
              {field.required && (
                <span className="text-red-500 ml-0.5" aria-label="required">*</span>
              )}
            </label>

            {field.type === "textarea" ? (
              <textarea
                id={inputId}
                name={field.id}
                rows={4}
                required={field.required}
                placeholder={field.placeholder}
                value={values[field.id] ?? ""}
                onChange={(e) => handleChange(field.id, e.target.value)}
                onBlur={() => handleBlur(field.id)}
                aria-required={field.required}
                aria-invalid={hasError || undefined}
                aria-describedby={hasError ? errorId : undefined}
                className={`${baseInput} resize-y`}
              />
            ) : field.type === "select" ? (
              <select
                id={inputId}
                name={field.id}
                required={field.required}
                value={values[field.id] ?? ""}
                onChange={(e) => handleChange(field.id, e.target.value)}
                onBlur={() => handleBlur(field.id)}
                aria-required={field.required}
                aria-invalid={hasError || undefined}
                aria-describedby={hasError ? errorId : undefined}
                className={baseInput}
              >
                <option value="">Select a department…</option>
                {field.options?.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            ) : (
              <input
                id={inputId}
                name={field.id}
                type={field.type}
                required={field.required}
                placeholder={field.placeholder}
                autoComplete={field.autoComplete}
                value={values[field.id] ?? ""}
                onChange={(e) => handleChange(field.id, e.target.value)}
                onBlur={() => handleBlur(field.id)}
                aria-required={field.required}
                aria-invalid={hasError || undefined}
                aria-describedby={hasError ? errorId : undefined}
                className={baseInput}
              />
            )}

            {hasError && (
              <p id={errorId} className="mt-1 text-xs text-red-600" role="alert" aria-live="polite">
                {field.label} is required.
              </p>
            )}
          </div>
        );
      })}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full justify-center"
        disabled={status === "submitting"}
        aria-busy={status === "submitting"}
      >
        {status === "submitting" ? (
          <>
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z" />
            </svg>
            Sending…
          </>
        ) : (
          "Send Message"
        )}
      </Button>

      <p className="text-xs text-slate-400 text-center">
        For emergencies, call <strong>911</strong>. For police non-emergency, call{" "}
        <a href="tel:+15559110000" className="text-civic-600 hover:underline">(555) 911-0000</a>.
      </p>
    </form>
  );
}
