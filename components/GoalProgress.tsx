
import React from 'react';
import { Goal } from '../types';
import { Target, Trophy } from 'lucide-react';

interface GoalProgressProps {
  goals: Goal[];
}

export const GoalProgress: React.FC<GoalProgressProps> = ({ goals }) => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-emerald-50">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-emerald-900">Spiritual Goals</h3>
        <Trophy className="w-5 h-5 text-gold" />
      </div>

      <div className="space-y-6">
        {goals.map(goal => {
          const progress = Math.min(Math.round((goal.current / goal.target) * 100), 100);
          return (
            <div key={goal.id} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-semibold text-emerald-800">{goal.title}</span>
                <span className="text-slate-500">{goal.current} / {goal.target} {goal.unit}</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-600 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <div className="flex justify-end">
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  {progress}% COMPLETED
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 bg-[#FDFBF7] border border-amber-100 p-4 rounded-2xl flex items-start space-x-3">
        <div className="p-2 bg-white rounded-lg shadow-sm">
          <Target className="w-5 h-5 text-amber-600" />
        </div>
        <div>
          <p className="text-xs font-bold text-amber-900 uppercase tracking-wider">Current Streak</p>
          <p className="text-lg font-bold text-emerald-900">14 Days Clean</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Keep pushing, you are doing great!</p>
        </div>
      </div>
    </div>
  );
};
