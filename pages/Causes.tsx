import React, { useState, useEffect } from 'react';
import { SectionHeader, DiyaLamp } from '../components/ui/SacredComponents';
import { CauseCard } from '../components/ui/CauseCard';
import { NepalMap } from '../components/ui/NepalMap';
import { MOCK_CAUSES } from '../constants';
import { CauseCategory, Cause } from '../types';
import { Filter, Map, LayoutGrid, X, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase, mapCause } from '../lib/supabaseClient';

export const Causes = () => {
  const [activeCategory, setActiveCategory] = useState<CauseCategory | 'All'>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [filterMessage, setFilterMessage] = useState<string | null>(null);
  const [causes, setCauses] = useState<Cause[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCauses = async () => {
      try {
        const { data, error } = await supabase
          .from('causes')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        if (data) {
          setCauses(data.map(mapCause));
        } else {
          setCauses(MOCK_CAUSES); // Fallback if DB empty
        }
      } catch (err) {
        console.error('Error fetching causes:', err);
        setCauses(MOCK_CAUSES);
      } finally {
        setLoading(false);
      }
    };

    fetchCauses();
  }, []);
  
  const filteredCauses = activeCategory === 'All' 
    ? causes 
    : causes.filter(c => c.category === activeCategory);

  const handleProvinceSelect = (name: string) => {
    setFilterMessage(`Filtering causes in ${name} Province...`);
    // In a real app, this would filter the list based on location data
    setTimeout(() => setFilterMessage(null), 3000);
  };

  return (
    <div className="min-h-screen bg-nepal-cream animate-in fade-in duration-500">
      
      {/* Sacred Hero for Causes */}
      <div className="bg-stone-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-20" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
           <div className="inline-block mb-4"><DiyaLamp size="sm" /></div>
           <h1 className="font-sacred text-5xl md:text-6xl text-nepal-gold mb-4">सेवा नै धर्म हो</h1>
           <p className="font-sans text-stone-300 text-lg max-w-2xl mx-auto">
             Service is the ultimate religion. Choose a cause that speaks to your soul.
             Every project is verified, tracked, and transparent.
           </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 relative">
        {/* Toast Notification */}
        <AnimatePresence>
          {filterMessage && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-stone-900 text-white px-6 py-3 rounded-full shadow-xl flex items-center space-x-3 border border-stone-700"
            >
              <div className="w-2 h-2 bg-nepal-gold rounded-full animate-pulse" />
              <span className="text-sm font-medium">{filterMessage}</span>
              <button onClick={() => setFilterMessage(null)} className="ml-2 hover:text-nepal-red"><X className="w-4 h-4" /></button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filters & Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
           <div className="flex overflow-x-auto pb-2 md:pb-0 space-x-2 w-full md:w-auto no-scrollbar">
              {['All', ...Object.values(CauseCategory)].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat as CauseCategory | 'All')}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                    activeCategory === cat 
                      ? 'bg-nepal-red text-white shadow-lg' 
                      : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
           </div>
           
           <div className="flex space-x-2">
              <button 
                onClick={() => setViewMode(viewMode === 'grid' ? 'map' : 'grid')}
                className="flex items-center space-x-2 px-4 py-2 bg-white border border-stone-200 rounded-lg text-sm font-medium text-stone-600 hover:text-nepal-red transition-colors"
              >
                 {viewMode === 'grid' ? <Map className="w-4 h-4" /> : <LayoutGrid className="w-4 h-4" />}
                 <span>{viewMode === 'grid' ? 'View Map' : 'View Grid'}</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-stone-200 rounded-lg text-sm font-medium text-stone-600 hover:text-nepal-red transition-colors">
                 <Filter className="w-4 h-4" />
                 <span>Filter</span>
              </button>
           </div>
        </div>

        {/* Map View */}
        {viewMode === 'map' && (
           <div className="mb-12 animate-in fade-in slide-in-from-top-4 duration-500">
              <NepalMap onProvinceSelect={handleProvinceSelect} />
           </div>
        )}

        {/* Grid */}
        {loading ? (
           <div className="flex justify-center py-20">
              <Loader2 className="w-10 h-10 animate-spin text-nepal-red" />
           </div>
        ) : (
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCauses.map(cause => (
                <CauseCard key={cause.id} cause={cause} />
              ))}
           </div>
        )}
      </div>
    </div>
  );
};