"use client";

import { useState, type KeyboardEvent } from "react";
import { X } from "lucide-react";

const slugifyTag = (raw: string) =>
  raw
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9_-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);

export function TagsInput({
  defaultValue = [],
  name = "tags",
}: {
  defaultValue?: string[];
  name?: string;
}) {
  const [tags, setTags] = useState<string[]>(defaultValue);
  const [draft, setDraft] = useState("");

  function add(raw: string) {
    const clean = slugifyTag(raw);
    if (!clean) return;
    if (tags.includes(clean)) return;
    if (tags.length >= 10) return;
    setTags([...tags, clean]);
    setDraft("");
  }

  function remove(tag: string) {
    setTags(tags.filter((t) => t !== tag));
  }

  function handleKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === "," || e.key === "Tab") {
      if (draft.trim()) {
        e.preventDefault();
        add(draft);
      }
    } else if (e.key === "Backspace" && !draft && tags.length > 0) {
      setTags(tags.slice(0, -1));
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <input type="hidden" name={name} value={JSON.stringify(tags)} />
      <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-xl border border-[var(--color-outline-variant)] bg-white min-h-[44px] focus-within:ring-2 focus-within:ring-[var(--color-secondary)]">
        {tags.map((t) => (
          <span
            key={t}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-xs font-bold"
          >
            #{t}
            <button
              type="button"
              onClick={() => remove(t)}
              className="w-4 h-4 inline-flex items-center justify-center rounded-full hover:bg-rose-100 hover:text-rose-700 transition-colors"
              aria-label={`Retirer ${t}`}
            >
              <X size={11} />
            </button>
          </span>
        ))}
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKey}
          placeholder={tags.length === 0 ? "ex: famille, nature, debutant (Enter pour ajouter)" : ""}
          className="flex-1 min-w-[150px] bg-transparent outline-none text-sm px-1 py-1"
          disabled={tags.length >= 10}
        />
      </div>
      <p className="text-[11px] text-[var(--color-on-surface-variant)]">
        {tags.length}/10 tags — Entrée ou virgule pour ajouter, Backspace pour retirer le dernier.
      </p>
    </div>
  );
}
