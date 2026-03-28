import Link from "next/link";

export default function EntryNotFound() {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-10 text-center">
      <h1 className="text-lg font-semibold text-zinc-900">일기를 찾을 수 없습니다</h1>
      <p className="mt-2 text-sm text-zinc-600">
        삭제되었거나 접근 권한이 없을 수 있습니다.
      </p>
      <Link
        href="/entries"
        className="mt-6 inline-block rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
      >
        목록으로
      </Link>
    </div>
  );
}
