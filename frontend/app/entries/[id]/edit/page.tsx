import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { updateEntry } from "@/app/entries/actions";
import { EntryForm } from "@/components/EntryForm";

export default async function EditEntryPage({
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

  const entryDate =
    typeof entry.entry_date === "string" && entry.entry_date.length >= 10
      ? entry.entry_date.slice(0, 10)
      : entry.entry_date;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-zinc-900">일기 수정</h1>
        <Link
          href={`/entries/${id}`}
          className="text-sm text-zinc-600 hover:text-zinc-900"
        >
          ← 상세
        </Link>
      </div>
      <EntryForm
        action={updateEntry.bind(null, id)}
        submitLabel="수정 저장"
        initial={{
          title: entry.title,
          body: entry.body,
          mood: entry.mood,
          entry_date: entryDate,
        }}
      />
    </div>
  );
}
