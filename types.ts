
export enum HabitStatus {
  DONE = 'DONE',
  MISSED = 'MISSED',
  PARTIAL = 'PARTIAL',
  NONE = 'NONE'
}

export interface Habit {
  id: string;
  name: string;
  icon: string;
}

export interface DailyTracking {
  day: number;
  habits: Record<string, HabitStatus>;
  mood: string | null;
}

export interface UserProfile {
  name: string;
  email: string;
  picture: string;
}

export interface Goal {
  id: string;
  title: string;
  target: number;
  current: number;
  unit: string;
}

export interface MoodType {
  emoji: string;
  label: string;
  color: string;
  description?: string;
}
