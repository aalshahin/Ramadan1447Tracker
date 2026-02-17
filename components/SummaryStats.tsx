
import React, { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { DailyTracking, HabitStatus } from '../types';
import { RAMADAN_DAYS, THEME, INITIAL_HABITS } from '../constants';
import { toArabicDigits, toPercentArabic } from '../utils';

interface SummaryStatsProps {
  tracking: DailyTracking[];
  habitCount: number;
}

export const SummaryStats: React.FC<SummaryStatsProps> = ({ tracking, habitCount }) => {
  const trendData = useMemo(() => {
    return tracking.map(d => {
      let dailyScore = 0;
      Object.values(d.habits).forEach(s => {
        if (s === HabitStatus.DONE) dailyScore += 1;
        if (s === HabitStatus.PARTIAL) dailyScore += 0.5;
      });
      return {
        day: d.day,
        arabicDay: toArabicDigits(d.day),
        score: (dailyScore / habitCount) * 100
      };
    });
  }, [tracking, habitCount]);

  const statsByDay = useMemo(() => {
    return tracking.map(d => {
      const vals = Object.values(d.habits);
      const completed = vals.filter(v => v === HabitStatus.DONE).length;
      const missed = vals.filter(v => v === HabitStatus.MISSED || v === HabitStatus.NONE).length;
      const percent = Math.round((completed / habitCount) * 100);
      return { day: d.day, completed, missed, percent };
    });
  }, [tracking, habitCount]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        <div className="md:col-span-3 space-y-4">
          <div className="bg-amber-100 border-2 border-slate-800 p-6 flex flex-col items-center justify-center rounded shadow-sm h-32">
            <h2 className="text-4xl font-bold text-slate-900 font-arabic">رمضان {toArabicDigits(1447)}</h2>
            <p className=" font-arabic italic mt-2 center">لا تنسنا يا أخي من دعائك</p>

          </div>

          <div className="bg-white border-2 border-slate-300 p-3 rounded shadow-sm text-sm">
            <div className="flex justify-between items-center mb-1">
              <span className="font-bold text-slate-900">الشهر</span>
              <span className="text-slate-700 font-arabic">رمضان</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-900">السنة</span>
              <span className="text-slate-700 font-arabic">{toArabicDigits(1447)} هـ</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-9 bg-white border-2 border-slate-300 rounded overflow-hidden shadow-sm h-full">
          <div className="bg-slate-200 px-4 py-1 font-bold text-center border-b border-slate-300 text-slate-900">نسبة الإنجاز اليومي</div>
          <div className="h-40 p-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis
                  dataKey="day"
                  axisLine={true}
                  tickLine={true}
                  tick={{ fontSize: 10, fill: '#0f172a' }}
                  interval={1}
                  tickFormatter={(val) => toArabicDigits(val)}
                />
                <YAxis
                  axisLine={true}
                  tickLine={true}
                  tick={{ fontSize: 10, fill: '#0f172a' }}
                  domain={[0, 100]}
                  tickFormatter={(val) => toPercentArabic(val)}
                />
                <Tooltip
                  labelFormatter={(val) => `اليوم ${toArabicDigits(val)}`}
                  formatter={(val: number) => [toPercentArabic(Math.round(val)), "نسبة الإنجاز"]}
                />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#e11d48"
                  fill="#fb7185"
                  strokeWidth={2}
                  dot={{ r: 3, fill: '#e11d48' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-slate-200 border-2 border-slate-300 rounded overflow-x-auto custom-scrollbar">
        <table className="w-full text-[10px] text-right planner-table">
          <tbody className="text-slate-900">
            <tr>
              <td className="p-1 font-bold bg-slate-300 w-32 border-l border-slate-400">تم الإنجاز</td>
              {statsByDay.map(s => <td key={`c-${s.day}`} className="p-1 text-center w-8">{toArabicDigits(s.completed)}</td>)}
            </tr>
            <tr>
              <td className="p-1 font-bold bg-slate-300 w-32 border-l border-slate-400">لم ينجز</td>
              {statsByDay.map(s => <td key={`nc-${s.day}`} className="p-1 text-center w-8">{toArabicDigits(s.missed)}</td>)}
            </tr>
            <tr className="bg-amber-100 font-bold">
              <td className="p-1 font-bold bg-amber-200 w-32 border-l border-slate-400 text-amber-950">النسبة المئوية</td>
              {statsByDay.map(s => <td key={`p-${s.day}`} className="p-1 text-center w-8">{toPercentArabic(s.percent)}</td>)}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
