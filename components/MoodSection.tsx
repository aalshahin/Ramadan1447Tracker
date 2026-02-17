
import React from 'react';
import { MOODS } from '../constants';
import { DailyTracking } from '../types';
import { toArabicDigits } from '../utils';

interface MoodSectionProps {
  tracking: DailyTracking[];
  onUpdateMood: (day: number, moodKey: string) => void;
}

export const MoodSection: React.FC<MoodSectionProps> = ({ tracking, onUpdateMood }) => {
  return (
    <div className="bg-white border-2 border-slate-300 rounded-lg overflow-hidden shadow-md">
      <div className="bg-blue-800 text-white px-4 py-2 font-bold text-lg">الحالة المزاجية اليومية</div>
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full planner-table text-xs">
          <thead>
            <tr className="bg-slate-50">
              <th className="p-3 text-right font-bold w-48 text-slate-900">كيف تشعر اليوم؟</th>
              {tracking.map(day => (
                <th key={`mh-${day.day}`} className="p-1 text-center border-slate-200 w-10 text-slate-900">
                  {toArabicDigits(day.day)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-3 font-medium text-slate-800">اختر حالتك</td>
              {tracking.map(day => (
                <td key={`md-${day.day}`} className="p-1 relative group">
                  <button
                    className={`w-8 h-8 rounded border transition-all flex items-center justify-center mx-auto
                      ${day.mood && MOODS[day.mood] ? 'bg-white border-blue-400 shadow-sm' : 'bg-slate-50 border-slate-200 hover:border-blue-300'}`}
                  >
                    {day.mood && MOODS[day.mood] ? MOODS[day.mood].emoji : <span className="text-[10px] text-slate-300">+</span>}
                  </button>

                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:flex group-focus-within:flex bg-white shadow-xl border border-slate-300 p-1 rounded z-30 space-x-1 space-x-reverse">
                    {Object.keys(MOODS).map(mKey => (
                      <button
                        key={mKey}
                        onClick={() => onUpdateMood(day.day, mKey)}
                        title={MOODS[mKey].label}
                        className="w-8 h-8 hover:bg-slate-100 rounded flex items-center justify-center transition-colors"
                      >
                        {MOODS[mKey].emoji}
                      </button>
                    ))}
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <div className="p-4 bg-slate-50 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {Object.entries(MOODS).map(([key, config]) => (
          <div key={key} className="flex items-start space-x-3 space-x-reverse text-xs bg-white p-2 rounded border border-slate-200">
            <span className="text-2xl shrink-0">{config.emoji}</span>
            <div className="flex flex-col">
              <span className="font-bold text-slate-900">{config.label}</span>
              <span className="text-slate-500 italic leading-tight">{config.description}</span>
            </div>
          </div>
        ))}
        <div className="flex items-start space-x-3 space-x-reverse text-xs bg-white p-2 rounded border border-slate-200">
          <p className=" font-arabic italic text-lg center">لا تنسنا يا أخي من دعائك</p>
        </div>
      </div>
    </div>
  );
};
