import React from 'react';
import { motion } from 'framer-motion';
import { SacredBellStatic, DiyaLamp } from '../components/ui/SacredComponents';
import { MOCK_CAUSES } from '../constants';
import { Link } from 'react-router-dom';

export const PunyaKosh = () => {
  const religiousCauses = MOCK_CAUSES.filter(c => c.isPunyaKosh);

  return (
    <div className="bg-stone-950 min-h-screen text-stone-200 selection:bg-amber-900 selection:text-amber-100">
      {/* Sacred Hero */}
      <div className="relative h-[80vh] flex flex-col items-center justify-center overflow-hidden sacred-gradient">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-30" />
        
        {/* Animated Diyas Floating */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
           {[...Array(20)].map((_, i) => (
             <motion.div
               key={i}
               className="absolute opacity-30"
               style={{
                 left: `${Math.random() * 100}%`,
                 top: `${Math.random() * 100}%`,
               }}
               animate={{
                 y: [0, -50, 0],
                 opacity: [0.2, 0.5, 0.2]
               }}
               transition={{
                 duration: 4 + Math.random() * 4,
                 repeat: Infinity,
                 ease: "easeInOut"
               }}
             >
               <DiyaLamp size="sm" />
             </motion.div>
           ))}
        </div>

        {/* Central Content */}
        <div className="relative z-10 text-center px-4">
           <SacredBellStatic />
           
           <h1 className="font-sacred text-7xl md:text-9xl text-transparent bg-clip-text bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 mt-8 mb-2 drop-shadow-[0_0_15px_rgba(251,191,36,0.3)]">
             पुण्य कोष
           </h1>
           <div className="font-sacred text-2xl text-amber-500/80 mb-12 tracking-widest">ॐ नमः शिवाय</div>

           <div className="bg-stone-900/50 backdrop-blur-xl border border-amber-500/20 px-8 py-4 rounded-2xl inline-flex items-center space-x-6">
              <div className="text-right">
                <div className="text-xs text-stone-400 uppercase tracking-widest">Total Diyas Lit</div>
                <div className="font-display text-3xl text-amber-400 font-bold">१,२४,५९२</div>
              </div>
              <div className="h-10 w-[1px] bg-amber-500/30" />
              <div className="text-left">
                <div className="text-xs text-stone-400 uppercase tracking-widest">Daily Aarti Fund</div>
                <div className="font-display text-3xl text-green-400 font-bold">Active</div>
              </div>
           </div>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 -mt-20 relative z-20 mb-24">
        <div className="bg-stone-900 border border-stone-800 p-2 rounded-2xl shadow-2xl flex flex-wrap justify-center gap-2">
          {['Pashupatinath', 'Guthi/Jatra', 'Buddhist', 'Temple Restoration', 'Sadhu Bhandara', 'Ancestor Dedication'].map((cat, i) => (
             <button key={i} className={`px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${i === 0 ? 'bg-amber-600 text-stone-950 font-bold shadow-lg shadow-amber-900/50' : 'bg-stone-800 text-stone-400 hover:text-amber-200 hover:bg-stone-700'}`}>
               {cat}
             </button>
          ))}
        </div>
      </div>

      {/* Featured Sacred Causes */}
      <div className="max-w-7xl mx-auto px-4 pb-24">
        <h3 className="font-sacred text-3xl text-amber-100 mb-8 border-l-4 border-amber-600 pl-4">
          Featured Dharmik Causes
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {religiousCauses.map(cause => (
             <Link key={cause.id} to={`/causes`} className="bg-stone-900 border border-amber-900/30 rounded-2xl overflow-hidden group hover:border-amber-500/50 transition-all duration-500">
                <div className="relative aspect-video overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-t from-stone-900 to-transparent z-10" />
                   <img src={cause.image} alt={cause.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100" />
                   <div className="absolute bottom-4 left-4 z-20">
                      <div className="text-amber-400 text-xs font-bold tracking-widest uppercase mb-1">
                        {cause.punyaMultiplier}x Punya Multiplier
                      </div>
                      <h4 className="font-display text-xl text-white">{cause.nepaliTitle}</h4>
                   </div>
                </div>
                <div className="p-6">
                   <p className="text-stone-400 text-sm mb-6 line-clamp-2">{cause.description}</p>
                   <div className="w-full h-1 bg-stone-800 rounded-full mb-4">
                      <div className="h-full bg-amber-600 rounded-full" style={{ width: `${(cause.raisedAmount/cause.targetAmount)*100}%` }} />
                   </div>
                   <div className="flex justify-between items-center">
                      <span className="text-stone-500 text-sm">Target: रु {(cause.targetAmount/100000).toFixed(1)} Lakhs</span>
                      <span className="text-amber-400 font-bold">Donate Now &rarr;</span>
                   </div>
                </div>
             </Link>
           ))}
        </div>
      </div>
    </div>
  );
};
