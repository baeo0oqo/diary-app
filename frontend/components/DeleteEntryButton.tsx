"use client";

import { useTransition } from "react";
import { deleteEntry } from "@/app/entries/actions";

export function DeleteEntryButton({ entryId }: { entryId: string }) {
  const [pending, startTransition] = useTransition();

  function handleClick() {
    if (!confirm("이 일기를 삭제할까요?")) return;
    startTransition(async () => {
      try {
        await deleteEntry(entryId);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "삭제에 실패했습니다.";
        alert(msg);
      }
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={pending}
      className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm text-red-800 hover:bg-red-100 disabled:opacity-50"
    >
      {pending ? "삭제 중…" : "삭제"}
    </button>
  );
}
