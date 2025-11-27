import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { SectionHeader } from '../components/ui/SacredComponents';
import { BagmatiRiver, PrayerFlags } from '../components/ui/SacredAnimations';
import { CauseCard } from '../components/ui/CauseCard';
import { STATS, MOCK_CAUSES } from '../constants';
import { Cause } from '../types';
import { motion } from 'framer-motion';
import { supabase, mapCause } from '../lib/supabaseClient';

// Animated Ticker Component
const LiveTicker = () => {
  const [index, setIndex] = React.useState(0);
  const donations = [
    { name: 'Sita R.', amount: 1008, location: 'Pokhara' },
    { name: 'Ram K.', amount: 500, location: 'Kathmandu' },
    { name: 'Anonymous', amount: 5100, location: 'London' },
    { name: 'Hari B.', amount: 108, location: 'Sydney' }
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % donations.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute top-24 left-1/2 -translate-x-1/2 z-20 bg-stone-900/40 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full flex items-center space-x-3 shadow-xl">
      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
      <div className="text-xs text-white/90">
         <span className="font-bold text-nepal-gold">{donations[index].name}</span> just donated 
         <span className="font-bold"> रु {donations[index].amount}</span> from {donations[index].location}
      </div>
    </div>
  );
};

export const Home = () => {
  const [causes, setCauses] = useState<Cause[]>(MOCK_CAUSES.slice(0, 4));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCauses = async () => {
      try {
        const { data, error } = await supabase
          .from('causes')
          .select('*')
          .limit(4)
          .order('created_at', { ascending: false });

        if (error) throw error;
        if (data && data.length > 0) {
          setCauses(data.map(mapCause));
        }
      } catch (err) {
        console.error('Error fetching causes:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCauses();
  }, []);

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-stone-900">
        <PrayerFlags />
        <LiveTicker />
        <div className="absolute inset-0 opacity-40">
           <img src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2071&auto=format&fit=crop" className="w-full h-full object-cover" alt="Nepal Landscape" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/60 to-transparent" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-12">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-6 inline-block"
          >
             <span className="px-4 py-1.5 rounded-full border border-nepal-gold/30 bg-nepal-gold/10 text-nepal-gold text-sm font-medium tracking-widest uppercase backdrop-blur-sm">
                Next-Gen Philanthropy
             </span>
          </motion.div>
          
          <h1 className="font-sacred text-6xl md:text-8xl text-white mb-6 leading-tight drop-shadow-2xl">
            हर पैसा देखिन्छ,<br/> <span className="text-nepal-gold">हर पैसा पुग्छ</span>
          </h1>
          
          <p className="font-sans text-xl text-stone-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Spashta Nepal is the world's most transparent donation platform. 
            We track every rupee from your wallet to the destination.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/causes" className="w-full sm:w-auto px-8 py-4 bg-nepal-red hover:bg-red-700 text-white rounded-full font-bold text-lg shadow-lg shadow-red-900/50 transition-all transform hover:-translate-y-1">
              Start Donating
            </Link>
            <Link to="/punya" className="w-full sm:w-auto px-8 py-4 bg-stone-800 hover:bg-stone-700 text-white rounded-full font-bold text-lg border border-stone-600 transition-all flex items-center justify-center">
              <span className="mr-2">✨</span> Punya Kosh
            </Link>
          </div>
        </div>

        {/* Bagmati Pravaah (River of Light) */}
        <BagmatiRiver />

        {/* Stats Strip */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/5 backdrop-blur-md border-t border-white/10 hidden md:block z-20">
           <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between">
              {STATS.map((stat, i) => (
                <div key={i} className="text-center">
                   <div className="text-2xl font-display font-bold text-white">{stat.value}</div>
                   <div className="text-xs text-stone-400 uppercase">{stat.label}</div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Featured Causes */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <SectionHeader title="तत्काल आवश्यकता" subtitle="Urgent causes needing your help today" />
        
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl h-96 animate-pulse bg-stone-100" />
             ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {causes.map(cause => (
              <CauseCard key={cause.id} cause={cause} />
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <Link to="/causes" className="inline-flex items-center text-nepal-red font-bold hover:underline underline-offset-4">
            VIEW ALL CAUSES <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Transparency Promise */}
      <section className="bg-stone-100 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1">
              <div className="inline-block p-3 rounded-2xl bg-nepal-blue/10 text-nepal-blue mb-6">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-800 mb-6">
                The <span className="text-nepal-red">88/12</span> Promise
              </h2>
              <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                We revolutionized charity operations. 88% of your donation goes directly to the verified cause. 
                12% is used to pay our team respectable, public salaries.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-stone-700">
                  <div className="w-2 h-2 rounded-full bg-green-500 mr-3" />
                  Staff salaries are public on our website
                </li>
                <li className="flex items-center text-stone-700">
                  <div className="w-2 h-2 rounded-full bg-green-500 mr-3" />
                  Live bank transfer tracking
                </li>
                <li className="flex items-center text-stone-700">
                  <div className="w-2 h-2 rounded-full bg-green-500 mr-3" />
                  Automatic overflow redistribution
                </li>
              </ul>
              <Link to="/salaries" className="px-6 py-3 bg-white border border-stone-300 rounded-lg font-medium text-stone-800 hover:bg-stone-50 transition-colors shadow-sm">
                View Public Ledger
              </Link>
            </div>
            <div className="flex-1 w-full relative">
               {/* Abstract Visualization of 88/12 */}
               <div className="aspect-square bg-white rounded-full shadow-2xl relative p-8 flex items-center justify-center border-[20px] border-stone-50">
                  <div className="w-full h-full rounded-full border-[32px] border-nepal-red relative flex items-center justify-center">
                     <div className="absolute -top-8 right-12 bg-white px-4 py-2 rounded-lg shadow-lg text-nepal-red font-bold border border-red-100">88% Cause</div>
                     <div className="w-full h-full rounded-full border-[32px] border-transparent border-t-nepal-blue rotate-45 opacity-20 absolute" />
                     <div className="text-center">
                        <div className="font-sacred text-6xl text-stone-800">१००%</div>
                        <div className="text-sm font-bold tracking-widest text-stone-400 uppercase">Impact</div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};