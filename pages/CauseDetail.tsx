import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_CAUSES } from '../constants';
import { Heart, Users, ArrowRight, Share2, AlertCircle, Clock, Loader2 } from 'lucide-react';
import { DiyaLamp } from '../components/ui/SacredComponents';
import { SacredDiyaRing } from '../components/ui/SacredAnimations';
import { supabase, mapCause } from '../lib/supabaseClient';
import { Cause } from '../types';

export const CauseDetail = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('story');
  const [cause, setCause] = useState<Cause | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCause = async () => {
      if (!id) return;
      
      try {
        const { data, error } = await supabase
          .from('causes')
          .select('*')
          .eq('id', id)
          .single();

        if (error) throw error;
        if (data) {
          setCause(mapCause(data));
        } else {
          setCause(MOCK_CAUSES.find(c => c.id === id) || null);
        }
      } catch (err) {
        console.error(err);
        setCause(MOCK_CAUSES.find(c => c.id === id) || null);
      } finally {
        setLoading(false);
      }
    };

    fetchCause();
    
    // Subscribe to realtime changes for this cause (e.g. raised amount updates)
    const subscription = supabase
      .channel(`cause-${id}`)
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'causes', filter: `id=eq.${id}` }, (payload) => {
        setCause(prev => prev ? { ...prev, ...mapCause(payload.new) } : null);
      })
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-nepal-cream flex items-center justify-center">
         <Loader2 className="w-10 h-10 animate-spin text-nepal-red" />
      </div>
    );
  }

  if (!cause) {
    return <div className="p-10 text-center">Cause not found</div>;
  }

  const percent = Math.round((cause.raisedAmount / cause.targetAmount) * 100);

  return (
    <div className="min-h-screen bg-nepal-cream animate-in fade-in duration-500 pb-20 lg:pb-0">
      {/* Hero Header */}
      <div className="relative h-[60vh] md:h-[50vh]">
         <div className="absolute inset-0">
            <img src={cause.image} className="w-full h-full object-cover" alt={cause.title} />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/50 to-transparent" />
            {cause.isPunyaKosh && (
               <div className="absolute inset-0 bg-gradient-to-b from-amber-900/40 to-stone-900/80 mix-blend-multiply" />
            )}
         </div>
         <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
            <div className="max-w-7xl mx-auto">
               <div className="flex items-center space-x-2 mb-4">
                  <span className="bg-nepal-red text-white px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full">
                    {cause.category}
                  </span>
                  {cause.isPunyaKosh && (
                    <span className="bg-nepal-gold text-stone-900 px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full flex items-center">
                      <span className="mr-1">✨</span> Punya Kosh
                    </span>
                  )}
               </div>
               <h1 className="font-sacred text-4xl md:text-6xl text-white mb-2 shadow-sm">{cause.nepaliTitle}</h1>
               <p className="text-xl text-stone-200 font-sans max-w-2xl">{cause.title}</p>
            </div>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 -mt-20 relative z-10">
         <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Content */}
            <div className="flex-1 bg-white rounded-3xl shadow-xl border border-stone-200 overflow-hidden">
               {/* Sacred Visualizer for Punya Kosh */}
               {cause.isPunyaKosh && (
                  <div className="bg-stone-950 py-12 border-b border-amber-500/20 relative overflow-hidden">
                     <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-20" />
                     <SacredDiyaRing />
                     <div className="text-center mt-8 relative z-10">
                        <div className="text-amber-500 text-xs uppercase tracking-widest font-bold mb-1">Live Spiritual Impact</div>
                        <div className="font-sacred text-3xl text-white">
                           {cause.donorsCount.toLocaleString()} <span className="text-stone-500 text-lg">Diyas Lit</span>
                        </div>
                     </div>
                  </div>
               )}

               {/* Tabs */}
               <div className="flex border-b border-stone-100 overflow-x-auto no-scrollbar">
                  {['Story', 'Updates', 'Donors', 'Overflow Logic'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab.toLowerCase())}
                      className={`flex-1 py-4 px-4 text-sm font-bold uppercase tracking-wide transition-colors whitespace-nowrap ${
                        activeTab === tab.toLowerCase() 
                          ? 'border-b-4 border-nepal-red text-nepal-red bg-red-50/50' 
                          : 'text-stone-500 hover:text-stone-800 hover:bg-stone-50'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
               </div>

               <div className="p-8 min-h-[400px]">
                  {activeTab === 'story' && (
                    <div className="prose prose-stone max-w-none">
                       <p className="lead text-xl text-stone-600 italic border-l-4 border-nepal-gold pl-4 mb-6">
                         "{cause.description}"
                       </p>
                       <p>
                         Namaste. We are raising funds for <strong>{cause.location}</strong>. 
                         The situation is critical and requires immediate intervention. 
                         Your support will directly fund materials, labor, and essential supplies.
                       </p>
                       <h3 className="font-sacred text-2xl mt-8 mb-4 text-stone-800">Why this matters</h3>
                       <p>
                         Every rupee donated to Spashta Nepal is tracked. This project aims to impact {cause.donorsCount * 5} lives directly. 
                         The community has already rallied, contributing labor and local materials. We need your help to cross the finish line.
                       </p>
                       <div className="mt-8 bg-stone-50 p-6 rounded-xl border border-stone-100 flex items-start space-x-4">
                          <Clock className="w-6 h-6 text-stone-400 mt-1" />
                          <div>
                             <h4 className="font-bold text-stone-800">Timeline</h4>
                             <p className="text-sm text-stone-600">Expected completion: Shrawan 2082</p>
                          </div>
                       </div>
                    </div>
                  )}

                  {activeTab === 'donors' && (
                    <div className="space-y-4">
                       {[1,2,3,4,5].map((_, i) => (
                         <div key={i} className="flex items-center justify-between p-4 bg-stone-50 rounded-xl border border-stone-100">
                            <div className="flex items-center space-x-4">
                               <div className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center text-stone-500 font-bold">
                                 {['S','R','A','M','K'][i]}
                               </div>
                               <div>
                                  <div className="font-bold text-stone-800">{['Sita Ram', 'Ramesh K.', 'Anonymous', 'Mahesh G.', 'Kamala T.'][i]}</div>
                                  <div className="text-xs text-stone-500">2 hours ago</div>
                               </div>
                            </div>
                            <div className="font-mono font-bold text-stone-700">
                               रु {[1008, 500, 5100, 108, 2500][i]}
                            </div>
                         </div>
                       ))}
                       <button className="w-full py-3 text-center text-nepal-red font-bold text-sm hover:underline">
                          View All {cause.donorsCount} Donors
                       </button>
                    </div>
                  )}

                  {activeTab === 'overflow logic' && (
                     <div className="text-center">
                        <div className="inline-block p-4 bg-blue-50 rounded-full text-blue-600 mb-6">
                           <AlertCircle className="w-8 h-8" />
                        </div>
                        <h3 className="font-sacred text-2xl text-stone-800 mb-4">What if we raise too much?</h3>
                        <p className="text-stone-600 mb-8 max-w-lg mx-auto">
                           Spashta Nepal has an automatic "Overflow Protocol". Funds raised above 100% are not held idle.
                        </p>
                        
                        <div className="flex flex-col items-center space-y-4 max-w-md mx-auto relative">
                           {/* Step 1 */}
                           <div className="w-full p-4 border-2 border-green-500 bg-green-50 rounded-xl relative z-10">
                              <div className="font-bold text-green-800">100% Target Met</div>
                              <div className="text-xs text-green-600">Project fully funded</div>
                           </div>
                           <div className="h-8 w-0.5 bg-stone-300"></div>
                           
                           {/* Step 2 */}
                           <div className="w-full p-4 border-2 border-nepal-gold bg-yellow-50 rounded-xl relative z-10">
                              <div className="font-bold text-yellow-800">Excess to Same District</div>
                              <div className="text-xs text-yellow-600">Funds move to nearest similar cause</div>
                           </div>
                           <div className="h-8 w-0.5 bg-stone-300"></div>

                           {/* Step 3 */}
                           <div className="w-full p-4 border-2 border-nepal-red bg-red-50 rounded-xl relative z-10">
                              <div className="font-bold text-nepal-red">National Priority Fund</div>
                              <div className="text-xs text-red-400">Final destination for overflow</div>
                           </div>
                        </div>
                     </div>
                  )}

                  {activeTab === 'updates' && (
                     <div className="text-center py-12 text-stone-500">
                        <p>No field updates yet. Project is in fundraising phase.</p>
                     </div>
                  )}
               </div>
            </div>

            {/* Sticky Sidebar (Desktop) */}
            <div className="hidden lg:block lg:w-96 space-y-6">
               <div className="bg-white p-6 rounded-3xl shadow-xl border border-stone-200 sticky top-24">
                  <div className="mb-6">
                     <div className="flex justify-between items-end mb-2">
                        <span className="text-3xl font-display font-bold text-stone-800">
                           रु {cause.raisedAmount.toLocaleString()}
                        </span>
                        <span className="text-sm font-medium text-stone-500 mb-1">
                           of रु {cause.targetAmount.toLocaleString()}
                        </span>
                     </div>
                     <div className="w-full h-3 bg-stone-100 rounded-full overflow-hidden">
                        <div 
                           className={`h-full rounded-full ${cause.isPunyaKosh ? 'bg-gradient-to-r from-amber-400 to-amber-600' : 'bg-nepal-red'}`} 
                           style={{ width: `${percent}%` }}
                        />
                     </div>
                     <div className="mt-2 text-right text-xs font-bold text-stone-400 uppercase">
                        {cause.donorsCount} people donated
                     </div>
                  </div>

                  <Link 
                     to={`/donate/${cause.id}`} 
                     className="block w-full py-4 bg-nepal-red hover:bg-red-800 text-white text-center font-bold text-lg rounded-xl shadow-lg shadow-red-500/30 transition-all transform active:scale-95 mb-4"
                  >
                     Donate Now
                  </Link>

                  <button className="w-full py-3 bg-white border-2 border-stone-200 text-stone-700 font-bold rounded-xl hover:bg-stone-50 transition-colors flex items-center justify-center space-x-2">
                     <Share2 className="w-4 h-4" />
                     <span>Share Cause</span>
                  </button>
                  
                  <div className="mt-6 pt-6 border-t border-stone-100 text-center">
                     <div className="flex items-center justify-center space-x-2 text-xs text-stone-400 font-medium uppercase tracking-wider">
                        <Users className="w-4 h-4" />
                        <span>Managed by Spashta Team</span>
                     </div>
                  </div>
               </div>

               {cause.isPunyaKosh && (
                  <div className="bg-stone-900 text-amber-100 p-6 rounded-3xl border border-amber-500/30 relative overflow-hidden">
                     <div className="absolute top-0 right-0 p-4 opacity-20"><DiyaLamp size="lg" /></div>
                     <h3 className="font-sacred text-xl text-nepal-gold mb-2">Punya Multiplier Active</h3>
                     <p className="text-sm text-stone-400 mb-4">
                        Donating to this spiritual cause grants <span className="text-white font-bold">{cause.punyaMultiplier}x</span> merit points on your profile.
                     </p>
                     <div className="text-xs font-mono text-amber-500 border border-amber-500/30 rounded p-2 inline-block">
                        MULTIPLIER: {cause.punyaMultiplier}X
                     </div>
                  </div>
               )}
            </div>
         </div>
      </div>

      {/* Mobile Sticky Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-md border-t border-stone-200 lg:hidden z-50 shadow-[0_-5px_20px_rgba(0,0,0,0.1)]">
         <div className="flex gap-4 items-center">
            <div className="flex-1">
               <div className="text-xs text-stone-500 uppercase font-bold">Raised</div>
               <div className="font-bold text-stone-800">रु {cause.raisedAmount.toLocaleString()} <span className="text-stone-400 font-normal">({percent}%)</span></div>
            </div>
            <Link 
               to={`/donate/${cause.id}`} 
               className="px-8 py-3 bg-nepal-red text-white font-bold rounded-full shadow-lg"
            >
               Donate Now
            </Link>
         </div>
      </div>
    </div>
  );
};