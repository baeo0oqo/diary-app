import Link from "next/link";
import { LogoutButton } from "@/components/LogoutButton";

export default function EntriesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-3">
          <Link href="/entries" className="text-lg font-semibold text-zinc-900">
            나만의 일기장
          </Link>
          <nav className="flex items-center gap-3">
            <Link
              href="/entries"
              className="text-sm text-zinc-600 hover:text-zinc-900"
            >
              목록
            </Link>
            <Link
              href="/entries/new"
              className="text-sm font-medium text-zinc-900 hover:underline"
            >
              새 일기
            </Link>
            <LogoutButton />
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-8">{children}</main>
    </div>
  );
}
