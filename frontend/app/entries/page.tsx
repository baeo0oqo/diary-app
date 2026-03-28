import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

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

export default async function EntriesPage() {
  const supabase = await createClient();
  const { data: entries, error } = await supabase
    .from("entries")
    .select("id, title, mood, entry_date, body")
    .order("entry_date", { ascending: false });

  if (error) {
    return (
      <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
        목록을 불러오지 못했습니다: {error.message}
      </p>
    );
  }

  if (!entries?.length) {
    return (
      <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center">
        <p className="text-zinc-600">아직 일기가 없습니다.</p>
        <Link
          href="/entries/new"
          className="mt-4 inline-block rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          첫 일기 쓰기
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-zinc-900">일기 목록</h1>
      <p className="mt-1 text-sm text-zinc-600">기록일 최신 순</p>
      <ul className="mt-6 flex flex-col gap-3">
        {entries.map((row) => (
          <li key={row.id}>
            <Link
              href={`/entries/${row.id}`}
              className="block rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:border-zinc-300"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-medium text-zinc-900">{row.title}</span>
                <span className="text-sm text-zinc-500">{row.entry_date}</span>
              </div>
              <p className="mt-1 text-xs text-zinc-500">기분: {moodLabel(row.mood)}</p>
              {row.body ? (
                <p className="mt-2 line-clamp-2 text-sm text-zinc-600">{row.body}</p>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
