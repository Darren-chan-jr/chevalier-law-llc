"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { visiblePracticeGroups } from "@/data/practice-areas";

const FIRM_EMAIL = "info@chevalierlawllc.com";

/**
 * Enquiry form. There is no backend yet, so submitting opens the visitor's email
 * app with the enquiry pre-filled (nothing is stored on the site).
 * To receive enquiries directly, connect this to a form service or an API route later.
 */
export default function EnquiryForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "");
    const area = String(f.get("area") ?? "");
    const subject = `Enquiry${area ? ` (${area})` : ""} from ${name}`;
    const body = [
      `Name: ${name}`,
      `Company: ${f.get("company") ?? ""}`,
      `Email: ${f.get("email") ?? ""}`,
      `Phone: ${f.get("phone") ?? ""}`,
      `Area of law: ${area || "Not sure"}`,
      "",
      String(f.get("message") ?? ""),
    ].join("\n");
    window.location.href = `mailto:${FIRM_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field =
    "mt-2 w-full border-0 border-b border-slate-300 bg-transparent px-0 py-2.5 text-[15px] text-brand placeholder:text-slate-400 focus:border-brand focus:outline-none focus:ring-0";
  const label = "text-[11.5px] font-semibold uppercase tracking-[0.16em] text-slate-500";

  return (
    <form onSubmit={onSubmit} className="grid gap-7 sm:grid-cols-2">
      <label className="block">
        <span className={label}>Name *</span>
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="block">
        <span className={label}>Company</span>
        <input name="company" autoComplete="organization" className={field} />
      </label>
      <label className="block">
        <span className={label}>Email *</span>
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="block">
        <span className={label}>Phone</span>
        <input name="phone" type="tel" autoComplete="tel" className={field} />
      </label>
      <label className="block sm:col-span-2">
        <span className={label}>Area of law</span>
        <select name="area" defaultValue="" className={field}>
          <option value="">Not sure</option>
          {visiblePracticeGroups.map((g) => (
            <optgroup key={g.title} label={g.title}>
              {g.items.map((i) => (
                <option key={i.slug} value={i.name}>{i.name}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className={label}>How can we help? *</span>
        <textarea name="message" required rows={5} className={`${field} resize-y`} placeholder="A brief outline of your matter" />
      </label>

      <p className="text-xs leading-relaxed text-slate-500 sm:col-span-2">
        Please do not send confidential information until we have confirmed that we can act for
        you. Submitting an enquiry does not create a lawyer–client relationship.
      </p>

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="btn-navy">
          <Send size={15} /> Send enquiry
        </button>
        {sent && (
          <p className="text-sm text-slate-600" role="status">
            Your email app should open with the enquiry. If it doesn&rsquo;t, email us at{" "}
            <a href={`mailto:${FIRM_EMAIL}`} className="text-brand underline">{FIRM_EMAIL}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
