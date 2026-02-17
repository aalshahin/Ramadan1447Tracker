
import { MoodType, Habit } from './types';

export const MOODS: Record<string, MoodType> = {
  grateful: {
    emoji: '🤲🏻',
    label: 'ممتن',
    color: 'bg-emerald-100 text-emerald-900',
    description: 'يشعر بالرضا والشكر لله على الصيام والعبادات والنعمة'
  },
  tired: {
    emoji: '😴',
    label: 'متعب',
    color: 'bg-amber-100 text-amber-900',
    description: 'تعب جسدي أو ذهني بسبب الصيام والعمل والقيام'
  },
  guilty: {
    emoji: '😔',
    label: 'مذنب / مقصّر',
    color: 'bg-rose-100 text-rose-900',
    description: 'يشعر أنه قصّر في العبادة أو ضيّع وقتًا'
  },
  peaceful: {
    emoji: '🕊️',
    label: 'مطمئن',
    color: 'bg-blue-100 text-blue-900',
    description: 'حالة سكينة وراحة قلب بعد الصلاة والذكر'
  },
  motivated: {
    emoji: '💪',
    label: 'متحفّز',
    color: 'bg-indigo-100 text-indigo-900',
    description: 'متحمس لليوم التالي وتحسين العبادة والعادات'
  },
};

export const INITIAL_HABITS: Habit[] = [
  { id: 'h1', name: 'الصلوات الخمس', icon: 'Sun' },
  { id: 'h2', name: 'قراءة القرآن', icon: 'Book' },
  { id: 'h3', name: 'الصدقة', icon: 'Heart' },
  { id: 'h4', name: 'أذكار الصباح والمساء', icon: 'Zap' },
  { id: 'h5', name: 'إفطار صحي', icon: 'Utensils' },
  { id: 'h6', name: 'صلاة التراويح', icon: 'Moon' },
];

export const RAMADAN_DAYS = 30;

// Ramadan 1447 starts on a Thursday. 
// Mapping index: Thu=0, Fri=1, Sat=2, Sun=3, Mon=4, Tue=5, Wed=6
export const WEEKDAYS_AR = ['الخميس', 'الجمعة', 'السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء'];

export const THEME = {
  cream: '#FDFBF7',
  emerald: '#065F46',
  midnight: '#1E293B',
  gold: '#D4AF37',
  weekColors: [
    { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-900', active: 'bg-rose-600' },
    { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-900', active: 'bg-emerald-600' },
    { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-900', active: 'bg-amber-600' },
    { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-900', active: 'bg-blue-600' },
  ]
};
