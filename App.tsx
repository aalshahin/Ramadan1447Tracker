
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { SummaryStats } from './components/SummaryStats';
import { HabitTracker } from './components/HabitTracker';
import { MoodSection } from './components/MoodSection';
import { RAMADAN_DAYS, INITIAL_HABITS } from './constants';
import { HabitStatus, DailyTracking, Habit } from './types';
import { toArabicDigits } from './utils';

const STORAGE_KEY = 'ramadan_1447_tracker_data';

const App: React.FC = () => {
  const [habits, setHabits] = useState<Habit[]>(INITIAL_HABITS);
  const [tracking, setTracking] = useState<DailyTracking[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // منطق تحميل البيانات
  const loadUserData = () => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.tracking) setTracking(parsed.tracking);
        if (parsed.habits) setHabits(parsed.habits);
      } catch (e) {
        console.error("Failed to parse saved data", e);
      }
    } else {
      // بيانات افتراضية إذا لم يوجد سجل سابق
      setTracking(Array.from({ length: RAMADAN_DAYS }, (_, i) => ({
        day: i + 1,
        habits: INITIAL_HABITS.reduce((acc, h) => ({ ...acc, [h.id]: HabitStatus.NONE }), {}),
        mood: null
      })));
      setHabits(INITIAL_HABITS);
    }
    setIsLoaded(true);
  };

  useEffect(() => {
    loadUserData();
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ tracking, habits }));
    }
  }, [tracking, habits, isLoaded]);

  const updateHabit = (day: number, habitId: string) => {
    setTracking(prev => prev.map(d => {
      if (d.day === day) {
        const current = d.habits[habitId];
        const next = current === HabitStatus.DONE ? HabitStatus.NONE : HabitStatus.DONE;
        return { ...d, habits: { ...d.habits, [habitId]: next } };
      }
      return d;
    }));
  };

  const updateMood = (day: number, moodKey: string) => {
    setTracking(prev => prev.map(d => (d.day === day ? { ...d, mood: moodKey } : d)));
  };

  const addHabit = (name: string) => {
    const newId = `custom-${Date.now()}`;
    const newHabit = { id: newId, name, icon: 'Star' };
    setHabits(prev => [...prev, newHabit]);
    setTracking(prev => prev.map(d => ({
      ...d,
      habits: { ...d.habits, [newId]: HabitStatus.NONE }
    })));
  };

  const removeHabit = (id: string) => {
    setHabits(prev => prev.filter(h => h.id !== id));
    setTracking(prev => prev.map(d => {
      const newHabits = { ...d.habits };
      delete newHabits[id];
      return { ...d, habits: newHabits };
    }));
  };

  return (
    <Layout>
      <div className="max-w-[1400px] mx-auto px-4 py-8 space-y-10 pb-20">

        {isLoaded && (
          <>
            <SummaryStats tracking={tracking} habitCount={habits.length} />
            <HabitTracker
              tracking={tracking}
              habits={habits}
              onUpdate={updateHabit}
              onAddHabit={addHabit}
              onRemoveHabit={removeHabit}
            />
            <MoodSection tracking={tracking} onUpdateMood={updateMood} />
          </>
        )}

        <div className="mt-12 p-6 bg-emerald-900 rounded-lg text-white text-center shadow-lg border-2 border-gold/30">
          <p className="text-2xl font-bold font-arabic mb-2">رمضان مبارك {toArabicDigits('١٤٤٧')}</p>
          <p className="text-white font-arabic italic mb-2">لا تنسنا يا أخي من دعائك</p>
          <p className="opacity-80 font-arabic italic">"أفضل الأعمال أدومها وإن قل"</p>
        </div>
      </div>
    </Layout>
  );
};

export default App;
