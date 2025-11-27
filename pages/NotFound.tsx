import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { DiyaLamp } from '../components/ui/SacredComponents';

export const NotFound = () => {
  return (
    <div className="min-h-screen bg-stone-950 flex flex-col items-center justify-center text-center p-4 relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-20" />
      
      <div className="relative z-10 animate-in fade-in zoom-in duration-700">
        <div className="mb-8 scale-150">
          <DiyaLamp size="lg" />
        </div>
        
        <h1 className="font-sacred text-9xl text-stone-800 mb-0 leading-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-sm opacity-50 pointer-events-none">
          404
        </h1>
        
        <h2 className="font-sacred text-4xl md:text-5xl text-nepal-gold mb-4 relative z-10">
          बाटो हराउनुभयो?
        </h2>
        
        <p className="font-sans text-stone-400 text-lg max-w-md mx-auto mb-10 leading-relaxed">
          The path you seek is veiled in mist. Even in wandering, there is purpose. 
          Let us guide you back to the sanctuary.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            to="/" 
            className="px-8 py-3 bg-nepal-red hover:bg-red-700 text-white rounded-full font-bold transition-all flex items-center shadow-lg shadow-red-900/30"
          >
            <Home className="w-4 h-4 mr-2" />
            Return Home
          </Link>
          <button 
            onClick={() => window.history.back()} 
            className="px-8 py-3 bg-stone-900 border border-stone-700 text-stone-400 hover:text-white rounded-full font-bold transition-all flex items-center"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </button>
        </div>
      </div>
      
      <div className="absolute bottom-8 text-stone-600 text-xs uppercase tracking-widest">
        Spashta Nepal • Error 404
      </div>
    </div>
  );
};