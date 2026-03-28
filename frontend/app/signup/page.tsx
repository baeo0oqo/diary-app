"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setPending(true);
    const supabase = createClient();
    const { data, error: signError } = await supabase.auth.signUp({
      email,
      password,
    });
    setPending(false);
    if (signError) {
      setError(signError.message);
      return;
    }
    if (data.session) {
      router.push("/entries");
      router.refresh();
      return;
    }
    setInfo(
      "가입 확인 메일을 보냈을 수 있습니다. 메일함을 확인한 뒤 로그인해 주세요.",
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4">
      <div className="w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
        <h1 className="text-xl font-semibold text-zinc-900">회원가입</h1>
        <p className="mt-1 text-sm text-zinc-600">나만의 일기장</p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          {error ? (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
              {error}
            </p>
          ) : null}
          {info ? (
            <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900" role="status">
              {info}
            </p>
          ) : null}

          <label className="flex flex-col gap-1 text-sm font-medium text-zinc-800">
            이메일
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="rounded-lg border border-zinc-300 px-3 py-2 text-base font-normal"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-zinc-800">
            비밀번호
            <input
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="rounded-lg border border-zinc-300 px-3 py-2 text-base font-normal"
            />
          </label>

          <button
            type="submit"
            disabled={pending}
            className="mt-2 rounded-lg bg-zinc-900 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
          >
            {pending ? "처리 중…" : "가입하기"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-zinc-600">
          이미 계정이 있나요?{" "}
          <Link href="/login" className="font-medium text-zinc-900 underline">
            로그인
          </Link>
        </p>
      </div>
    </div>
  );
}
