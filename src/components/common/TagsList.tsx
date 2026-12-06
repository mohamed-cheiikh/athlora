import { Link } from "@/i18n/navigation";
import { Tag } from "lucide-react";

interface Props {
  tags: string[];
  entity: "evenements" | "activites" | "hebergements";
  limit?: number;
}

export function TagsList({ tags, entity, limit }: Props) {
  if (!tags || tags.length === 0) return null;
  const shown = limit ? tags.slice(0, limit) : tags;

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <Tag size={14} className="text-slate-400" aria-hidden />
      {shown.map((tag) => (
        <Link
          key={tag}
          href={`/${entity}?tag=${encodeURIComponent(tag)}` as "/"}
          className="inline-flex items-center text-[11px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors"
        >
          #{tag}
        </Link>
      ))}
    </div>
  );
}
