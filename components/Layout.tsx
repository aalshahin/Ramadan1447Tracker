
import React from 'react';
import { Moon } from 'lucide-react';
import { toArabicDigits } from '../utils';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-5 pointer-events-none translate-x-1/4 -translate-y-1/4">
        <div className="w-full h-full border-[20px] border-[#065F46] rounded-full"></div>
      </div>
      <div className="absolute bottom-0 left-0 w-64 h-64 opacity-5 pointer-events-none -translate-x-1/4 translate-y-1/4">
        <div className="w-full h-full border-[10px] border-[#B45309] rotate-45"></div>
      </div>

      <main className="flex-1 z-10">
        {children}
      </main>

      <footer className="bg-emerald-900 text-cream py-6 text-center z-10">
        <div className="flex items-center justify-center space-x-2 space-x-reverse text-sm opacity-90">
          <Moon className="w-4 h-4 text-gold fill-gold" />
          <span className="font-arabic">رمضان مبارك {toArabicDigits('١٤٤٧')} • لوحة تتبع الرحلة الإيمانية</span>
        </div>
      </footer>
    </div>
  );
};
