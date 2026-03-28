"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { FormState } from "@/app/entries/actions";
import type { Mood } from "@/lib/types";

const moods: { value: Mood; label: string }[] = [
  { value: "happy", label: "좋음" },
  { value: "neutral", label: "보통" },
  { value: "sad", label: "아쉬움" },
];

type EntryFormProps = {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  submitLabel: string;
  initial?: {
    title: string;
    body: string;
    mood: string;
    entry_date: string;
  };
};

export function EntryForm({ action, submitLabel, initial }: EntryFormProps) {
  const [state, formAction, pending] = useActionState(action, { error: null });

  return (
    <form action={formAction} className="mx-auto flex max-w-lg flex-col gap-4">
      {state.error ? (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
          {state.error}
        </p>
      ) : null}

      <label className="flex flex-col gap-1 text-sm font-medium text-zinc-800">
        제목
        <input
          name="title"
          type="text"
          required
          defaultValue={initial?.title}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-base font-normal"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium text-zinc-800">
        본문
        <textarea
          name="body"
          rows={6}
          defaultValue={initial?.body}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-base font-normal"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium text-zinc-800">
        기분
        <select
          name="mood"
          defaultValue={initial?.mood ?? "neutral"}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-base font-normal"
        >
          {moods.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium text-zinc-800">
        기록일
        <input
          name="entry_date"
          type="date"
          required
          defaultValue={initial?.entry_date}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-base font-normal"
        />
      </label>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
        >
          {pending ? "저장 중…" : submitLabel}
        </button>
        <Link
          href="/entries"
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
        >
          취소
        </Link>
      </div>
    </form>
  );
}
