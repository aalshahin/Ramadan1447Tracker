
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { SummaryStats } from './components/SummaryStats';
import { HabitTracker } from './components/HabitTracker';
import { MoodSection } from './components/MoodSection';
import { RAMADAN_DAYS, INITIAL_HABITS, MOODS } from './constants';
import { HabitStatus, DailyTracking, Habit, UserProfile } from './types';
import { toArabicDigits } from './utils';
import { LogOut, CloudCheck, ShieldCheck } from 'lucide-react';

const getStorageKey = (email?: string) => `ramadan_1447_user_${email || 'guest'}`;

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [habits, setHabits] = useState<Habit[]>(INITIAL_HABITS);
  const [tracking, setTracking] = useState<DailyTracking[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // منطق تحميل البيانات بناءً على المستخدم الحالي
  const loadUserData = (email?: string) => {
    const key = getStorageKey(email);
    const saved = localStorage.getItem(key);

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
    const savedUser = localStorage.getItem('ramadan_1447_active_user');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        loadUserData(parsedUser.email);
      } catch (e) {
        console.error("Failed to parse saved user", e);
        loadUserData();
      }
    } else {
      loadUserData();
    }
  }, []);

  useEffect(() => {
    if (isLoaded) {
      const dataKey = getStorageKey(user?.email);
      localStorage.setItem(dataKey, JSON.stringify({ tracking, habits }));

      if (user) {
        localStorage.setItem('ramadan_1447_active_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('ramadan_1447_active_user');
      }
    }
  }, [tracking, habits, user, isLoaded]);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('ramadan_1447_active_user');
  };

  // إعداد تسجيل دخول جوجل
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    const handleCredentialResponse = (response: any) => {
      try {
        const payload = JSON.parse(atob(response.credential.split('.')[1]));
        setUser({
          name: payload.name,
          email: payload.email,
          picture: payload.picture
        });
      } catch (error) {
        console.error("Error decoding google credential", error);
      }
    };

    const initGoogle = () => {
      const google = (window as any).google;
      if (google?.accounts?.id) {
        google.accounts.id.initialize({
          client_id: "108015493829-vkojbra23tb83bn4539fgij71sjrktvl.apps.googleusercontent.com",
          callback: handleCredentialResponse,
        });

        const btnElement = document.getElementById("google-login-btn");
        if (btnElement) {
          google.accounts.id.renderButton(
            btnElement,
            { theme: "outline", size: "large", shape: "pill", text: "signin_with", width: "250" }
          );
        }
      }
    };

    if ((window as any).google) {
      initGoogle();
    } else {
      interval = setInterval(() => {
        if ((window as any).google) {
          initGoogle();
          if (interval) clearInterval(interval);
        }
      }, 500);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [user]);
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

        {/* شريط التحكم العلوي */}
        <div className={`flex items-center p-4 rounded-2xl border border-slate-200 backdrop-blur-md shadow-sm ${user ? 'justify-center bg-white/40' : 'justify-between bg-white/70'}`}>
          {!user ? (
            <div className="flex flex-col gap-1 mx-auto">
              <div id="google-login-btn"></div>
              <p className="text-[10px] text-slate-400 text-center">سجل دخولك لحفظ بياناتك بشكل آمن</p>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 bg-white p-2 pr-4 rounded-full shadow-sm border border-emerald-100">
                <div className="text-right">
                  <p className="text-xs font-bold text-slate-900 leading-none">{user.name}</p>
                  <p className="text-[10px] text-slate-500 mt-1">{user.email}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-all group"
                title="تسجيل الخروج"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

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
