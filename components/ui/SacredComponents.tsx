import React from 'react';
import { motion } from 'framer-motion';

export const DiyaLamp = ({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-16 h-16'
  };

  return (
    <div className={`relative ${sizeClasses[size]} mx-auto`}>
      {/* Flame */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-[40%] h-[60%] bg-gradient-to-t from-orange-500 via-yellow-400 to-white rounded-full blur-[2px]"
      />
      {/* Base */}
      <div className="absolute bottom-0 w-full h-1/2 bg-amber-700 rounded-b-full shadow-lg border-t border-amber-500" />
    </div>
  );
};

export const SectionHeader = ({ title, subtitle, isDark = false }: { title: string, subtitle?: string, isDark?: boolean }) => (
  <div className="text-center mb-12 relative py-8">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-nepal-red/5 rounded-full blur-3xl" />
    <h2 className={`font-sacred text-4xl md:text-5xl mb-3 ${isDark ? 'text-nepal-gold' : 'text-stone-800'}`}>
      {title}
    </h2>
    {subtitle && (
      <p className={`font-sans text-lg tracking-wide ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
        {subtitle}
      </p>
    )}
    <div className="flex justify-center items-center mt-4 space-x-2">
      <div className={`h-[1px] w-12 ${isDark ? 'bg-nepal-gold/30' : 'bg-nepal-red/30'}`} />
      <div className={`w-2 h-2 rotate-45 ${isDark ? 'bg-nepal-gold' : 'bg-nepal-red'}`} />
      <div className={`h-[1px] w-12 ${isDark ? 'bg-nepal-gold/30' : 'bg-nepal-red/30'}`} />
    </div>
  </div>
);

export const SacredBellStatic = () => (
  <div className="relative group cursor-not-allowed opacity-90 hover:opacity-100 transition-opacity">
    <div className="w-1 bg-amber-600 h-16 mx-auto" />
    <div className="w-24 h-24 bg-gradient-to-b from-amber-300 to-amber-600 rounded-t-[3rem] rounded-b-lg mx-auto shadow-2xl relative border-b-8 border-amber-700">
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-amber-900/20 font-sacred text-4xl">ॐ</div>
    </div>
    <div className="w-4 h-12 bg-amber-800 mx-auto rounded-b-full -mt-2 shadow-inner" />
  </div>
);
