
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Sparkles, RefreshCw } from 'lucide-react';

export const DailyInsight: React.FC = () => {
  const [insight, setInsight] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const fetchInsight = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: 'Provide a short, beautiful spiritual reflection or practical tip for a person observing Ramadan 1447. Keep it under 150 characters. Mention one of the virtues: Patience, Charity, or Gratitude.',
      });
      setInsight(response.text || 'Make this Ramadan your best journey of self-discovery.');
    } catch (error) {
      console.error('Gemini error:', error);
      setInsight('Fasting is a shield; it protects the soul and purifies the heart.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInsight();
  }, []);

  return (
    <div className="bg-emerald-900 rounded-3xl p-6 text-cream shadow-lg relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Sparkles className="w-20 h-20" />
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-gold" />
            <span>Daily Insight</span>
          </h3>
          <button 
            onClick={fetchInsight}
            disabled={loading}
            className="p-1 hover:bg-white/10 rounded-full transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
        
        {loading ? (
          <div className="space-y-2 animate-pulse">
            <div className="h-4 bg-white/20 rounded w-full"></div>
            <div className="h-4 bg-white/20 rounded w-3/4"></div>
          </div>
        ) : (
          <p className="text-cream/90 leading-relaxed font-medium italic">
            "{insight}"
          </p>
        )}
      </div>
    </div>
  );
};
