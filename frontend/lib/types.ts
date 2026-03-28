export type Mood = "happy" | "sad" | "neutral";

export type Entry = {
  id: string;
  user_id: string;
  title: string;
  body: string;
  mood: string;
  entry_date: string;
  created_at: string;
  updated_at: string;
};
