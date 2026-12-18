"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useI18n } from "@/i18n";
import { saveSubmission, type Submission } from "@/lib/submissions";
import { Field, isEmail } from "./Field";

export type FormField = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "number" | "select" | "textarea";
  required?: boolean;
  options?: string[];
  placeholder?: string;
  /** Take the full row on wide screens. */
  full?: boolean;
  defaultValue?: string;
};

/**
 * Config-driven form used for the simple enquiry forms across the site.
 * Validates required fields and email format, shows a success state,
 * and stores the submission in memory (no backend yet).
 */
export function SimpleForm({
  id,
  kind,
  fields,
  submitLabel,
  successTitle,
  successBody,
  extra,
}: {
  id: string;
  kind: Submission["kind"];
  fields: FormField[];
  submitLabel?: string;
  successTitle: string;
  successBody: string;
  /** Extra payload stored with the submission, e.g. a product id. */
  extra?: Record<string, unknown>;
}) {
  const { t } = useI18n();
  const initial = () => Object.fromEntries(fields.map((f) => [f.name, f.defaultValue ?? ""]));
  const [values, setValues] = useState<Record<string, string>>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [ref, setRef] = useState("");

  const set = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: "" }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    for (const f of fields) {
      const v = (values[f.name] ?? "").trim();
      if (f.required && !v) next[f.name] = t.form.required;
      else if (f.type === "email" && v && !isEmail(v)) next[f.name] = t.form.email;
    }
    setErrors(next);
    const firstInvalid = fields.find((f) => next[f.name]);
    if (firstInvalid) {
      document.getElementById(`${id}-${firstInvalid.name}`)?.focus();
      return;
    }
    setState("sending");
    // Simulated network delay so the sending state is visible.
    window.setTimeout(() => {
      const saved = saveSubmission(kind, { ...values, ...extra });
      setRef(saved.id);
      setState("done");
    }, 600);
  };

  if (state === "done") {
    return (
      <div role="status" className="flex flex-col items-start rounded-[1.5rem] bg-sand-100 p-6 sm:p-8">
        <CheckCircle2 className="h-9 w-9 text-brand-600" aria-hidden="true" />
        <h3 className="mt-4 text-xl font-semibold text-ink-950">{successTitle}</h3>
        <p className="mt-2 leading-relaxed text-ink-700">{successBody}</p>
        <p className="mt-3 font-mono text-xs text-ink-500">Ref. {ref}</p>
        <button
          type="button"
          className="btn btn-sm btn-outline mt-6"
          onClick={() => {
            setValues(initial());
            setState("idle");
          }}
        >
          {t.form.again}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      {fields.map((f) => {
        const fid = `${id}-${f.name}`;
        const common = {
          id: fid,
          name: f.name,
          value: values[f.name] ?? "",
          "aria-invalid": errors[f.name] ? true : undefined,
          "aria-describedby": errors[f.name] ? `${fid}-error` : undefined,
          className: "field-input",
        } as const;
        return (
          <Field
            key={f.name}
            id={fid}
            label={f.label}
            error={errors[f.name]}
            optional={!f.required}
            className={f.full || f.type === "textarea" ? "sm:col-span-2" : ""}
          >
            {f.type === "select" ? (
              <select {...common} onChange={(e) => set(f.name, e.target.value)}>
                <option value="">{t.form.select}</option>
                {f.options?.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : f.type === "textarea" ? (
              <textarea {...common} rows={4} placeholder={f.placeholder} onChange={(e) => set(f.name, e.target.value)} />
            ) : (
              <input
                {...common}
                type={f.type ?? "text"}
                placeholder={f.placeholder}
                onChange={(e) => set(f.name, e.target.value)}
              />
            )}
          </Field>
        );
      })}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn btn-dark shrink-0 whitespace-nowrap" disabled={state === "sending"}>
          {state === "sending" ? t.form.sending : submitLabel ?? t.form.submit}
        </button>
        <p className="text-xs text-ink-400">{t.form.prototypeNote}</p>
      </div>
    </form>
  );
}
