"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type FormState = { error: string | null };

export async function createEntry(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "로그인이 필요합니다." };

  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "");
  const mood = String(formData.get("mood") ?? "neutral");
  const entry_date = String(formData.get("entry_date") ?? "").trim();

  if (!title) return { error: "제목을 입력해 주세요." };
  if (!entry_date) return { error: "기록일을 선택해 주세요." };

  const { data, error } = await supabase
    .from("entries")
    .insert({
      user_id: user.id,
      title,
      body,
      mood,
      entry_date,
    })
    .select("id")
    .single();

  if (error) return { error: error.message };

  revalidatePath("/entries");
  redirect(`/entries/${data.id}`);
}

export async function updateEntry(
  entryId: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "로그인이 필요합니다." };

  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "");
  const mood = String(formData.get("mood") ?? "neutral");
  const entry_date = String(formData.get("entry_date") ?? "").trim();

  if (!title) return { error: "제목을 입력해 주세요." };
  if (!entry_date) return { error: "기록일을 선택해 주세요." };

  const { error } = await supabase
    .from("entries")
    .update({
      title,
      body,
      mood,
      entry_date,
    })
    .eq("id", entryId);

  if (error) return { error: error.message };

  revalidatePath("/entries");
  revalidatePath(`/entries/${entryId}`);
  redirect(`/entries/${entryId}`);
}

export async function deleteEntry(entryId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { error } = await supabase.from("entries").delete().eq("id", entryId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/entries");
  redirect("/entries");
}
