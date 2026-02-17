
import React, { useState } from 'react';
import { WEEKDAYS_AR, THEME } from '../constants';
import { DailyTracking, HabitStatus, Habit } from '../types';
import { Check, Plus, X } from 'lucide-react';
import { toArabicDigits } from '../utils';

interface HabitTrackerProps {
  tracking: DailyTracking[];
  habits: Habit[];
  onUpdate: (day: number, habitId: string) => void;
  onAddHabit: (name: string) => void;
  onRemoveHabit: (id: string) => void;
}

export const HabitTracker: React.FC<HabitTrackerProps> = ({ tracking, habits, onUpdate, onAddHabit, onRemoveHabit }) => {
  const [newHabitName, setNewHabitName] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const weeks = [
    { name: 'الأسبوع ١', days: [1, 2, 3, 4, 5, 6, 7], colorIndex: 0 },
    { name: 'الأسبوع ٢', days: [8, 9, 10, 11, 12, 13, 14], colorIndex: 1 },
    { name: 'الأسبوع ٣', days: [15, 16, 17, 18, 19, 20, 21], colorIndex: 2 },
    { name: 'الأسبوع ٤', days: [22, 23, 24, 25, 26, 27, 28, 29, 30], colorIndex: 3 },
  ];

  const handleAdd = () => {
    if (newHabitName.trim()) {
      onAddHabit(newHabitName.trim());
      setNewHabitName('');
      setIsAdding(false);
    }
  };

  return (
    <div className="bg-white border-2 border-slate-300 rounded-lg overflow-hidden shadow-md">
      <div className="bg-blue-800 text-white px-4 py-2 font-bold text-lg flex justify-between items-center">
        <span>الأهداف والعبادات اليومية</span>
        <p className=" font-arabic italic center">لا تنسنا يا أخي من دعائك</p>

        <button
          onClick={() => setIsAdding(true)}
          className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded text-sm flex items-center space-x-1 space-x-reverse"
        >
          <Plus className="w-4 h-4" />
          <span>إضافة هدف</span>
        </button>
      </div>

      {isAdding && (
        <div className="p-4 bg-blue-50 border-b border-blue-200 flex items-center space-x-3 space-x-reverse">
          <input
            autoFocus
            className="flex-1 p-2 border border-blue-300 rounded outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="مثلاً: قراءة الجزء الأول، صيام التطوع..."
            value={newHabitName}
            onChange={(e) => setNewHabitName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          />
          <button onClick={handleAdd} className="bg-blue-600 text-white px-4 py-2 rounded font-bold">إضافة</button>
          <button onClick={() => setIsAdding(false)} className="text-slate-500 hover:text-rose-500"><X /></button>
        </div>
      )}

      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full planner-table border-collapse text-sm">
          <thead>
            <tr className="bg-amber-50">
              <th rowSpan={3} className="p-4 text-center font-bold text-xl border-l-2 border-slate-300 w-48 text-slate-900">الهدف</th>
              {weeks.map((week, idx) => (
                <th key={week.name} colSpan={week.days.length} className={`p-2 text-center font-bold border-b-2 ${THEME.weekColors[idx].bg} ${THEME.weekColors[idx].text}`}>
                  {week.name}
                </th>
              ))}
            </tr>
            <tr className="bg-slate-50">
              {weeks.map((week, idx) => (
                week.days.map((day, dIdx) => (
                  <th key={`wd-${day}`} className={`p-1 text-[10px] font-bold border-slate-200 ${THEME.weekColors[idx].text}`}>
                    {WEEKDAYS_AR[(day - 1) % 7]}
                  </th>
                ))
              ))}
            </tr>
            <tr className="bg-slate-50">
              {weeks.map((week, idx) => (
                week.days.map(day => (
                  <th key={`dn-${day}`} className={`p-1 font-bold text-slate-900 border-slate-200`}>
                    {toArabicDigits(day)}
                  </th>
                ))
              ))}
            </tr>
          </thead>
          <tbody>
            {habits.map((habit) => (
              <tr key={habit.id} className="hover:bg-slate-50 transition-colors group">
                <td className="p-3 font-medium text-slate-800 border-l-2 border-slate-300 relative">
                  {habit.name}
                  {!INITIAL_HABITS_IDS.includes(habit.id) && (
                    <button
                      onClick={() => onRemoveHabit(habit.id)}
                      className="absolute left-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 text-rose-500 p-1 hover:bg-rose-50 rounded"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </td>
                {weeks.map((week, idx) => (
                  week.days.map(dayNum => {
                    const dayData = tracking.find(d => d.day === dayNum);
                    const status = dayData?.habits[habit.id] || HabitStatus.NONE;
                    const isDone = status === HabitStatus.DONE;

                    return (
                      <td key={`${habit.id}-${dayNum}`} className="p-1 text-center">
                        <button
                          onClick={() => onUpdate(dayNum, habit.id)}
                          className={`w-6 h-6 rounded border transition-all flex items-center justify-center mx-auto
                            ${isDone ? THEME.weekColors[idx].active : 'bg-white border-slate-300 hover:border-blue-400'}`}
                        >
                          {isDone && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
                        </button>
                      </td>
                    );
                  })
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const INITIAL_HABITS_IDS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];
