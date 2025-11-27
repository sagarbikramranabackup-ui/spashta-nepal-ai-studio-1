import React from 'react';
import { SectionHeader } from '../components/ui/SacredComponents';
import { ShieldCheck, Infinity as InfinityIcon, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Guthi = () => {
  return (
    <div className="min-h-screen bg-stone-100 animate-in fade-in duration-700">
      <div className="bg-stone-900 text-stone-200 py-20 relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] opacity-10" />
         <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <h1 className="font-sacred text-6xl text-nepal-gold mb-6">गुठी (Guthi)</h1>
            <p className="text-xl text-stone-400 max-w-2xl mx-auto leading-relaxed">
               Join the <strong>Digital Guthi</strong>. A modern revival of Nepal's ancient trust system. 
               Commit to a monthly donation and have your name inscribed on our digital stone tablets forever.
            </p>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
               { icon: InfinityIcon, title: 'Continuous Impact', desc: 'Automatic monthly support for the most urgent causes.' },
               { icon: Award, title: 'Stone Inscription', desc: 'Your name permanently listed on the digital Tamra Patra.' },
               { icon: ShieldCheck, title: 'Voting Rights', desc: 'Guthi members vote on next month’s national priority.' }
            ].map((item, i) => (
               <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200 text-center hover:-translate-y-1 transition-transform">
                  <div className="w-16 h-16 bg-nepal-red/10 text-nepal-red rounded-full flex items-center justify-center mx-auto mb-6">
                     <item.icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-stone-800 mb-2">{item.title}</h3>
                  <p className="text-stone-500">{item.desc}</p>
               </div>
            ))}
         </div>

         {/* Stone Tablet Visualization */}
         <div className="max-w-5xl mx-auto bg-stone-800 rounded-3xl p-4 md:p-8 shadow-2xl relative overflow-hidden border-8 border-stone-600">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30" />
            
            <div className="relative z-10 text-center mb-12">
               <div className="font-sacred text-4xl text-stone-400 mb-2">महादाता ताम्रपत्र</div>
               <div className="text-stone-500 text-sm uppercase tracking-[0.3em]">Founding Patrons • 2082</div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
               {[...Array(12)].map((_, i) => (
                  <div key={i} className="bg-gradient-to-br from-amber-700 to-amber-900 border border-amber-600/30 p-4 rounded shadow-inner text-center transform hover:scale-105 transition-transform cursor-default group">
                     <div className="font-sacred text-amber-200 text-lg mb-1 group-hover:text-white transition-colors">
                        {['Ram Bdr.', 'Sita Devi', 'Hari K.', 'Gopal M.', 'Laxmi P.', 'Shiva T.', 'Bishnu R.', 'Krishna S.', 'Durga B.', 'Ganesh A.', 'Saraswati', 'Arjun K.'][i]}
                     </div>
                     <div className="text-[10px] text-amber-400/60 uppercase tracking-widest">
                        Member
                     </div>
                  </div>
               ))}
               
               {/* Join Slot */}
               <Link to="/donate/guthi" className="bg-stone-700/50 border-2 border-dashed border-stone-600 p-4 rounded flex flex-col items-center justify-center hover:bg-stone-700 hover:border-nepal-gold transition-all group cursor-pointer">
                  <span className="text-stone-500 font-bold group-hover:text-nepal-gold text-2xl">+</span>
                  <span className="text-xs text-stone-500 uppercase mt-1 group-hover:text-white">Your Name</span>
               </Link>
            </div>
         </div>
         
         <div className="mt-12 text-center">
            <button className="bg-nepal-red hover:bg-red-800 text-white px-10 py-4 rounded-full font-bold text-lg shadow-lg shadow-red-500/30 transition-all">
               Join Guthi (Start Rs. 500/mo)
            </button>
         </div>
      </div>
    </div>
  );
};