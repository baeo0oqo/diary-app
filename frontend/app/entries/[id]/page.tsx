import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DeleteEntryButton } from "@/components/DeleteEntryButton";

function moodLabel(mood: string) {
  switch (mood) {
    case "happy":
      return "좋음";
    case "sad":
      return "아쉬움";
    default:
      return "보통";
  }
}

export default async function EntryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: entry, error } = await supabase
    .from("entries")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !entry) {
    notFound();
  }

  return (
    <article>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm text-zinc-500">{entry.entry_date}</p>
          <h1 className="mt-1 text-2xl font-semibold text-zinc-900">{entry.title}</h1>
          <p className="mt-2 text-sm text-zinc-600">기분: {moodLabel(entry.mood)}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/entries/${id}/edit`}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm text-zinc-800 hover:bg-zinc-50"
          >
            수정
          </Link>
          <DeleteEntryButton entryId={id} />
        </div>
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        <p className="whitespace-pre-wrap text-zinc-800">{entry.body || "(본문 없음)"}</p>
      </div>
      <p className="mt-6 text-center">
        <Link href="/entries" className="text-sm text-zinc-600 hover:text-zinc-900">
          ← 목록으로
        </Link>
      </p>
    </article>
  );
}
