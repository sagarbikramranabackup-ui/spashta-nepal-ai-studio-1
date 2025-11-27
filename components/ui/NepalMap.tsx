import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Simplified paths for Nepal's 7 provinces for visual representation
// These are stylized polygons to resemble the map of Nepal
const PROVINCE_PATHS = [
  { id: 'p1', name: 'Koshi', d: 'M 380 60 L 420 50 L 440 80 L 430 120 L 390 130 L 360 100 Z', color: '#DC143C' },
  { id: 'p2', name: 'Madhesh', d: 'M 320 130 L 390 130 L 380 150 L 310 150 Z', color: '#003893' },
  { id: 'p3', name: 'Bagmati', d: 'M 280 80 L 360 60 L 380 130 L 320 130 L 290 120 Z', color: '#FFD700' },
  { id: 'p4', name: 'Gandaki', d: 'M 220 50 L 280 60 L 290 120 L 240 120 L 200 90 Z', color: '#DC143C' },
  { id: 'p5', name: 'Lumbini', d: 'M 180 90 L 240 120 L 230 150 L 160 140 L 150 120 Z', color: '#003893' },
  { id: 'p6', name: 'Karnali', d: 'M 100 20 L 220 50 L 200 90 L 150 120 L 80 80 Z', color: '#FFD700' },
  { id: 'p7', name: 'Sudurpashchim', d: 'M 10 40 L 100 20 L 80 80 L 40 90 L 10 70 Z', color: '#DC143C' }
];

export const NepalMap = ({ onProvinceSelect }: { onProvinceSelect: (name: string) => void }) => {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="w-full aspect-[2/1] relative bg-stone-50 rounded-3xl border border-stone-200 overflow-hidden shadow-inner">
       <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
          <div className="text-[200px] font-sacred text-stone-900">नेपाल</div>
       </div>
       
       <svg viewBox="0 0 450 160" className="w-full h-full drop-shadow-xl p-4">
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {PROVINCE_PATHS.map((province) => (
            <motion.path
              key={province.id}
              d={province.d}
              fill={hovered === province.id ? province.color : '#e7e5e4'} // stone-200 default
              stroke="white"
              strokeWidth="1.5"
              className="cursor-pointer transition-colors duration-300"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02, zIndex: 10, filter: "url(#glow)" }}
              onHoverStart={() => setHovered(province.id)}
              onHoverEnd={() => setHovered(null)}
              onClick={() => onProvinceSelect(province.name)}
            />
          ))}

          {/* Labels (visible on hover) */}
          {PROVINCE_PATHS.map((province) => (
             hovered === province.id && (
               <motion.text
                 key={`text-${province.id}`}
                 x={getCentroid(province.d).x}
                 y={getCentroid(province.d).y}
                 textAnchor="middle"
                 fill="white"
                 fontSize="8"
                 fontWeight="bold"
                 pointerEvents="none"
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 className="font-sans uppercase tracking-widest drop-shadow-md"
               >
                 {province.name}
               </motion.text>
             )
          ))}
       </svg>

       <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur px-4 py-2 rounded-lg text-xs text-stone-500 border border-stone-100">
          Click a province to filter causes
       </div>
    </div>
  );
};

// Helper to find rough center of polygon for text placement
function getCentroid(d: string) {
  const points = d.replace(/[A-Z]/g, '').split(' ').filter(p => p !== '').map(Number);
  let x = 0, y = 0, k = 0;
  for (let i = 0; i < points.length; i += 2) {
    x += points[i];
    y += points[i + 1];
    k++;
  }
  return { x: x / k, y: y / k };
}