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

export const MOOD_OPTIONS = [
  { value: "happy", label: "좋음" },
  { value: "neutral", label: "보통" },
  { value: "sad", label: "나쁨" },
] as const;
