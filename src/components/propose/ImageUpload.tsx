"use client";

import { useRef, useState, useTransition } from "react";
import Image from "next/image";
import { ImagePlus, Loader2, X, AlertCircle } from "lucide-react";
import {
  uploadProposeImage,
  type UploadResult,
} from "@/lib/actions/public/upload-propose-image";

type Props = {
  accent: string;
  label: string;
  hint: string;
  chooseCta: string;
  removeCta: string;
  isAr: boolean;
  errorLabels: Record<
    Exclude<Extract<UploadResult, { ok: false }>["error"], never>,
    string
  >;
  onChange: (url: string | null) => void;
};

export default function ImageUpload({
  accent,
  label,
  hint,
  chooseCta,
  removeCta,
  isAr,
  errorLabels,
  onChange,
}: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handlePick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);

    startTransition(async () => {
      const fd = new FormData();
      fd.append("image", file);
      const result = await uploadProposeImage(fd);
      if (result.ok) {
        setPreview(result.url);
        onChange(result.url);
      } else {
        setPreview(null);
        onChange(null);
        setError(errorLabels[result.error] ?? errorLabels.uploadFailed);
      }
      if (inputRef.current) inputRef.current.value = "";
    });
  }

  function handleRemove() {
    setPreview(null);
    setError(null);
    onChange(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div className="md:col-span-2">
      <span className="text-xs font-extrabold uppercase tracking-wider text-[#64748B] block mb-1.5">
        {label}
      </span>

      {preview ? (
        <div className="relative rounded-xl overflow-hidden border border-[#E2E8F0] bg-white">
          <div className="relative aspect-[16/9] bg-[#F1F5F9]">
            <Image
              src={preview}
              alt="Preview"
              fill
              sizes="(max-width: 768px) 100vw, 640px"
              className="object-cover"
              unoptimized
            />
          </div>
          <button
            type="button"
            onClick={handleRemove}
            className={`absolute top-3 ${isAr ? "start-3" : "end-3"} inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 hover:bg-black/85 text-white text-[11px] font-extrabold uppercase tracking-wider transition-colors backdrop-blur-sm`}
          >
            <X size={12} /> {removeCta}
          </button>
        </div>
      ) : (
        <label
          className="relative flex flex-col items-center justify-center gap-2 py-8 px-5 rounded-xl border-2 border-dashed cursor-pointer transition-colors bg-[#F8F9FF]"
          style={{ borderColor: isPending ? accent : "#CBD5E1" }}
        >
          {isPending ? (
            <Loader2 size={28} className="animate-spin" style={{ color: accent }} />
          ) : (
            <ImagePlus size={28} style={{ color: accent }} />
          )}
          <span className="text-sm font-bold text-[#334155]">{chooseCta}</span>
          <span className="text-[11px] text-[#64748B]">{hint}</span>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handlePick}
            disabled={isPending}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          />
        </label>
      )}

      {error && (
        <div className="flex items-center gap-2 mt-2 px-3 py-2 rounded-lg bg-red-50 border border-red-200">
          <AlertCircle size={14} className="text-red-600 shrink-0" />
          <span className="text-xs text-red-700">{error}</span>
        </div>
      )}
    </div>
  );
}
