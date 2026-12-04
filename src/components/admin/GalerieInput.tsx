"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ImagePlus, Loader2, X } from "lucide-react";
import { uploadImageAction } from "@/lib/actions/admin/upload-image";

const MAX_IMAGES = 4;

export function GalerieInput({ defaultValue = [] }: { defaultValue?: string[] }) {
  const [urls, setUrls] = useState<string[]>(defaultValue);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setError(null);
    const remaining = MAX_IMAGES - urls.length;
    const selected = Array.from(files).slice(0, remaining);
    if (selected.length === 0) return;

    setUploading(true);
    try {
      const results = await Promise.all(
        selected.map(async (file) => {
          const fd = new FormData();
          fd.append("image", file);
          return uploadImageAction(fd);
        })
      );
      const newUrls = results.filter((u): u is string => Boolean(u));
      if (newUrls.length !== selected.length) {
        setError("Certaines images n'ont pas pu être uploadées.");
      }
      setUrls((prev) => [...prev, ...newUrls]);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function remove(idx: number) {
    setUrls((prev) => prev.filter((_, i) => i !== idx));
  }

  const canAdd = urls.length < MAX_IMAGES && !uploading;

  return (
    <div className="flex flex-col gap-3">
      <input type="hidden" name="galerie" value={JSON.stringify(urls)} />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {urls.map((url, i) => (
          <div
            key={url + i}
            className="relative aspect-video rounded-xl overflow-hidden border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)]"
          >
            <Image src={url} alt={`Photo ${i + 1}`} fill sizes="200px" className="object-cover" unoptimized />
            <button
              type="button"
              onClick={() => remove(i)}
              className="absolute top-1.5 end-1.5 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-rose-600 transition-colors"
              aria-label={`Retirer la photo ${i + 1}`}
            >
              <X size={14} />
            </button>
          </div>
        ))}

        {canAdd && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="aspect-video rounded-xl border-2 border-dashed border-[var(--color-outline-variant)] hover:border-[var(--color-secondary)] hover:bg-[var(--color-surface-container-low)] flex flex-col items-center justify-center gap-1.5 text-[var(--color-on-surface-variant)] hover:text-[var(--color-secondary)] transition-colors"
          >
            {uploading ? <Loader2 size={20} className="animate-spin" /> : <ImagePlus size={20} />}
            <span className="text-[11px] font-bold uppercase tracking-wider">
              {uploading ? "Upload…" : "Ajouter"}
            </span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      <p className="text-[11px] text-[var(--color-on-surface-variant)]">
        {urls.length}/{MAX_IMAGES} photos — ces images complètent la photo principale, affichées sous forme de galerie sur la fiche publique.
      </p>
      {error && <p className="text-xs text-rose-600 font-semibold">{error}</p>}
    </div>
  );
}
