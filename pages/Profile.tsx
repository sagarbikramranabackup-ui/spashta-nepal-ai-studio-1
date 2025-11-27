import React from 'react';
import { SectionHeader, DiyaLamp } from '../components/ui/SacredComponents';
import { Download, Award, Share2, MapPin, History, User } from 'lucide-react';
import { motion } from 'framer-motion';

const DONATION_HISTORY = [
  { id: 1, cause: 'Pashupatinath Aarti Fund', amount: 1008, date: '2 days ago', impact: 'Provided oil for 3 evenings', type: 'religious' },
  { id: 2, cause: 'Dolpa Water Project', amount: 5000, date: 'Last month', impact: '2 meters of piping installed', type: 'infrastructure' },
  { id: 3, cause: 'Emergency Surgery: Aarav', amount: 2500, date: '3 months ago', impact: 'Contributed to anesthesia', type: 'health' },
];

export const Profile = () => {
  return (
    <div className="min-h-screen bg-nepal-cream animate-in fade-in duration-700">
      {/* Profile Header */}
      <div className="bg-stone-900 text-white relative overflow-hidden pb-24">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-30" />
        <div className="max-w-7xl mx-auto px-4 pt-12 relative z-10">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
             <div className="relative">
                <div className="w-32 h-32 rounded-full border-4 border-nepal-gold overflow-hidden bg-stone-800">
                   <img src="https://picsum.photos/200/200?random=50" alt="User" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-nepal-red text-white text-xs font-bold px-3 py-1 rounded-full border border-stone-900 flex items-center shadow-lg">
                   <span className="mr-1">✨</span> Level 4 Seva
                </div>
             </div>
             
             <div className="text-center md:text-left flex-1">
                <h1 className="font-sacred text-4xl mb-2">Namaste, Suman Ji</h1>
                <p className="text-stone-400 max-w-lg mb-6">
                  "Service to humanity is service to God." Your journey of giving has touched lives across 3 provinces.
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                   <div className="bg-stone-800/50 backdrop-blur border border-stone-700 px-4 py-2 rounded-lg">
                      <div className="text-xs text-stone-500 uppercase tracking-widest">Total Given</div>
                      <div className="font-display text-2xl text-nepal-gold">रु 85,400</div>
                   </div>
                   <div className="bg-stone-800/50 backdrop-blur border border-stone-700 px-4 py-2 rounded-lg">
                      <div className="text-xs text-stone-500 uppercase tracking-widest">Punya Points</div>
                      <div className="font-display text-2xl text-white">4,208</div>
                   </div>
                   <div className="bg-stone-800/50 backdrop-blur border border-stone-700 px-4 py-2 rounded-lg">
                      <div className="text-xs text-stone-500 uppercase tracking-widest">Lives Touched</div>
                      <div className="font-display text-2xl text-green-400">12</div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-16 relative z-20 pb-20">
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: My Punya Wall */}
            <div className="lg:col-span-2 space-y-8">
               
               {/* Impact Timeline */}
               <div className="bg-white rounded-3xl shadow-lg border border-stone-200 p-8">
                  <div className="flex items-center space-x-3 mb-8">
                     <History className="w-6 h-6 text-nepal-red" />
                     <h2 className="font-display text-2xl font-bold text-stone-800">Your Impact Journey</h2>
                  </div>

                  <div className="space-y-8 relative">
                     <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-stone-100" />
                     
                     {DONATION_HISTORY.map((item) => (
                        <div key={item.id} className="relative pl-12">
                           <div className="absolute left-0 top-1 w-8 h-8 bg-white border-2 border-nepal-red rounded-full flex items-center justify-center z-10">
                              <div className="w-2 h-2 bg-nepal-red rounded-full" />
                           </div>
                           <div className="bg-stone-50 rounded-xl p-5 border border-stone-100 hover:shadow-md transition-shadow">
                              <div className="flex justify-between items-start mb-2">
                                 <div>
                                    <h3 className="font-bold text-stone-800 text-lg">{item.cause}</h3>
                                    <span className="text-xs font-medium text-stone-500 uppercase tracking-wider">{item.date}</span>
                                 </div>
                                 <div className="text-right">
                                    <div className="font-mono font-bold text-stone-700">रु {item.amount.toLocaleString()}</div>
                                    <div className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full inline-block mt-1 ${item.type === 'religious' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>
                                       {item.type}
                                    </div>
                                 </div>
                              </div>
                              <p className="text-sm text-stone-600 italic border-l-2 border-stone-300 pl-3">
                                 Impact: {item.impact}
                              </p>
                              
                              <div className="mt-4 flex gap-3">
                                 <button className="text-xs flex items-center text-stone-500 hover:text-nepal-red font-medium">
                                    <Download className="w-3 h-3 mr-1" /> Receipt
                                 </button>
                                 <button className="text-xs flex items-center text-stone-500 hover:text-nepal-red font-medium">
                                    <MapPin className="w-3 h-3 mr-1" /> Track Funds
                                 </button>
                              </div>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>

               {/* Overflow Journey Visualization */}
               <div className="bg-gradient-to-br from-nepal-blue/5 to-transparent rounded-3xl p-8 border border-nepal-blue/10">
                  <h2 className="font-display text-2xl font-bold text-stone-800 mb-4">Overflow Redirection Log</h2>
                  <p className="text-stone-600 mb-6 text-sm">
                     Spashta Nepal ensures 0% waste. When a cause is overfunded, your money moves automatically.
                  </p>
                  
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-100 flex flex-col md:flex-row items-center gap-4">
                     <div className="text-center md:text-left">
                        <div className="text-xs text-stone-400 uppercase font-bold">Original Cause</div>
                        <div className="font-bold text-stone-800">School Roof Repair</div>
                        <div className="text-xs text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded-full inline-block mt-1">100% Funded</div>
                     </div>
                     
                     <div className="flex-1 w-full h-1 bg-stone-200 relative">
                        <div className="absolute inset-0 bg-nepal-blue animate-pulse w-full origin-left" />
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-nepal-blue text-white text-[10px] font-bold px-2 py-1 rounded-full">
                           Redirecting रु 500
                        </div>
                     </div>
                     
                     <div className="text-center md:text-right">
                        <div className="text-xs text-stone-400 uppercase font-bold">Final Destination</div>
                        <div className="font-bold text-stone-800">Library Books (Same District)</div>
                        <div className="text-xs text-nepal-blue font-bold bg-blue-50 px-2 py-0.5 rounded-full inline-block mt-1">Funds Received</div>
                     </div>
                  </div>
               </div>
            </div>

            {/* Right Column: Certificates & Badges */}
            <div className="space-y-6">
               <div className="bg-white rounded-3xl shadow-xl border border-stone-200 p-6">
                  <h3 className="font-sacred text-xl text-stone-800 mb-6 flex items-center">
                     <Award className="w-5 h-5 mr-2 text-nepal-gold" />
                     My Punya Wall
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-3 mb-6">
                     <div className="aspect-square rounded-xl bg-stone-900 relative overflow-hidden group cursor-pointer border border-stone-700">
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center">
                           <DiyaLamp size="sm" />
                           <span className="text-nepal-gold font-sacred text-lg mt-2 leading-none">Maha<br/>Daani</span>
                        </div>
                     </div>
                     <div className="aspect-square rounded-xl bg-red-50 relative overflow-hidden group cursor-pointer border border-red-100 flex items-center justify-center">
                        <div className="text-center opacity-50 group-hover:opacity-100 transition-opacity">
                           <div className="text-2xl">🔒</div>
                           <div className="text-[10px] uppercase font-bold text-stone-400 mt-1">Locked</div>
                        </div>
                     </div>
                     <div className="aspect-square rounded-xl bg-blue-50 relative overflow-hidden group cursor-pointer border border-blue-100 flex items-center justify-center">
                        <div className="text-center">
                           <div className="text-2xl">💧</div>
                           <div className="text-[10px] uppercase font-bold text-blue-800 mt-1">Jal Seva</div>
                        </div>
                     </div>
                     <div className="aspect-square rounded-xl bg-amber-50 relative overflow-hidden group cursor-pointer border border-amber-100 flex items-center justify-center">
                        <div className="text-center">
                           <div className="text-2xl">🏛️</div>
                           <div className="text-[10px] uppercase font-bold text-amber-800 mt-1">Guthi</div>
                        </div>
                     </div>
                  </div>
                  
                  <button className="w-full py-3 bg-stone-900 text-white rounded-xl font-bold text-sm hover:bg-stone-800 transition flex items-center justify-center">
                     <Share2 className="w-4 h-4 mr-2" /> Share Profile
                  </button>
               </div>

               <div className="bg-nepal-red/5 border border-nepal-red/20 rounded-3xl p-6">
                  <h3 className="font-bold text-nepal-red mb-2">Monthly Commitment</h3>
                  <p className="text-sm text-stone-600 mb-4">
                     You are 12 days away from your next Guthi contribution.
                  </p>
                  <div className="w-full bg-stone-200 rounded-full h-2 mb-4">
                     <div className="bg-nepal-red h-2 rounded-full w-[60%]" />
                  </div>
                  <button className="text-xs font-bold text-stone-500 uppercase tracking-wide hover:text-stone-800">
                     Manage Subscription
                  </button>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};