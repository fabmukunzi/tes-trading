"use client";

import { useRef, useState } from "react";
import { FileText, UploadCloud, X } from "lucide-react";
import { useI18n } from "@/i18n";

export type PickedFile = { id: string; file: File; preview?: string };

const formatSize = (bytes: number) =>
  bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

/**
 * Drag-and-drop upload area with previews.
 * Files stay in browser memory only; nothing is uploaded in the prototype.
 */
export function FileDrop({
  id,
  label,
  hint,
  accept,
  max = 10,
  files,
  onChange,
}: {
  id: string;
  label: string;
  hint?: string;
  accept?: string;
  max?: number;
  files: PickedFile[];
  onChange: (files: PickedFile[]) => void;
}) {
  const { t } = useI18n();
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);

  const readPreview = (file: File) =>
    new Promise<string | undefined>((resolve) => {
      if (!file.type.startsWith("image/")) return resolve(undefined);
      const reader = new FileReader();
      reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : undefined);
      reader.onerror = () => resolve(undefined);
      reader.readAsDataURL(file);
    });

  const add = async (list: FileList | null) => {
    if (!list?.length) return;
    const known = new Set(files.map((f) => f.id));
    const fresh = Array.from(list).filter((file) => !known.has(`${file.name}-${file.size}-${file.lastModified}`));
    const picked: PickedFile[] = await Promise.all(
      fresh.map(async (file) => ({
        id: `${file.name}-${file.size}-${file.lastModified}`,
        file,
        preview: await readPreview(file),
      })),
    );
    onChange([...files, ...picked].slice(0, max));
  };

  const remove = (target: PickedFile) => onChange(files.filter((f) => f.id !== target.id));

  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        <span className="ml-1.5 font-normal text-ink-400">({t.common.optional})</span>
      </label>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          add(e.dataTransfer.files);
        }}
        className={`rounded-xl border-2 border-dashed px-5 py-7 text-center transition ${
          over ? "border-brand-500 bg-gold-400/10" : "border-ink-200 bg-sand-50 hover:border-ink-300"
        }`}
      >
        <UploadCloud className="mx-auto h-8 w-8 text-ink-400" strokeWidth={1.5} aria-hidden="true" />
        <p className="mt-2 text-sm font-medium text-ink-800">
          {t.apply.drop.title} <span className="font-normal text-ink-500">{t.apply.drop.or}</span>{" "}
          <button
            type="button"
            onClick={() => input.current?.click()}
            className="rounded font-semibold text-forest-700 underline underline-offset-2 hover:text-brand-600"
          >
            {t.apply.drop.browse}
          </button>
        </p>
        {hint && <p className="mt-1 text-xs text-ink-500">{hint}</p>}
        <input
          ref={input}
          id={id}
          type="file"
          multiple
          accept={accept}
          className="sr-only"
          onChange={(e) => {
            add(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {files.length > 0 && (
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {files.map((f) => (
            <li key={f.id} className="flex items-center gap-3 rounded-lg border border-ink-100 bg-white p-2 pr-3">
              {f.preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={f.preview} alt="" className="h-11 w-11 shrink-0 rounded-md object-cover" />
              ) : (
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-ink-100 text-ink-500">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-ink-900">{f.file.name}</span>
                <span className="block text-xs text-ink-500">{formatSize(f.file.size)}</span>
              </span>
              <button
                type="button"
                onClick={() => remove(f)}
                aria-label={`${t.apply.drop.remove}: ${f.file.name}`}
                className="rounded-md p-1.5 text-ink-400 transition hover:bg-ink-100 hover:text-brand-600"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
