import Link from "next/link";
import { createEntry } from "@/app/entries/actions";
import { EntryForm } from "@/components/EntryForm";

export default function NewEntryPage() {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-zinc-900">새 일기</h1>
        <Link
          href="/entries"
          className="text-sm text-zinc-600 hover:text-zinc-900"
        >
          ← 목록
        </Link>
      </div>
      <EntryForm action={createEntry} submitLabel="저장" />
    </div>
  );
}
