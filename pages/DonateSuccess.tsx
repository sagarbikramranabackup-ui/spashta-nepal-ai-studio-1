
import React, { useEffect } from 'react';
import { Link, useLocation, Navigate } from 'react-router-dom';
import { Check, Share2, MapPin } from 'lucide-react';
import { TikaConfetti } from '../components/ui/SacredAnimations';
import { playSacredBell } from '../utils/sound';

export const DonateSuccess = () => {
  const location = useLocation();
  const state = location.state as { amount: number, causeName: string, txnId: string, gateway: string } | null;

  // Play Bell Sound on Mount
  useEffect(() => {
    // Small delay to ensure interaction/load
    const timer = setTimeout(() => {
      playSacredBell();
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Redirect if no state (direct access)
  if (!state) {
     return <Navigate to="/" />;
  }

  return (
    <div className="min-h-screen bg-nepal-cream flex items-center justify-center p-4">
       <TikaConfetti />
       <div className="max-w-lg w-full bg-white rounded-3xl shadow-2xl overflow-hidden text-center relative animate-in zoom-in duration-500 z-10">
          <div className="bg-green-600 h-2" />
          <div className="p-8 md:p-12">
             <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                <div className="absolute inset-0 rounded-full border-4 border-white shadow-sm"></div>
                <Check className="w-10 h-10 text-green-600 relative z-10" />
             </div>
             
             <h2 className="font-sacred text-4xl text-stone-800 mb-2">धन्यवाद!</h2>
             <p className="font-sans text-lg text-stone-600 mb-8 leading-relaxed">
               Your offering of <span className="font-bold text-stone-800">रु {state.amount.toLocaleString()}</span> to <br/>
               <span className="text-nepal-red font-bold">{state.causeName}</span><br/>
               has been successfully received via {state.gateway}.
             </p>
             
             <div className="bg-stone-50 rounded-xl p-4 mb-8 border border-stone-100">
                <div className="text-sm text-stone-500 uppercase tracking-widest mb-1">Transaction ID</div>
                <div className="font-mono text-xl font-bold text-stone-800 tracking-wide">{state.txnId}</div>
             </div>

             <div className="space-y-3">
                <Link 
                  to={`/track/${state.txnId}`} 
                  state={state}
                  className="w-full bg-stone-900 text-white py-3 rounded-xl font-bold hover:bg-stone-800 transition flex items-center justify-center shadow-lg shadow-stone-900/10"
                >
                   <MapPin className="w-4 h-4 mr-2" />
                   Track My Donation
                </Link>
                <button className="w-full bg-white border-2 border-stone-200 text-stone-700 py-3 rounded-xl font-bold hover:bg-stone-50 transition flex items-center justify-center">
                   <Share2 className="w-4 h-4 mr-2" />
                   Share Certificate
                </button>
             </div>
          </div>
          
          {/* Decorative Footer */}
          <div className="bg-nepal-red/5 p-4 text-center border-t border-nepal-red/10">
             <span className="text-nepal-red font-sacred text-lg">जय नेपाल • सेवा नै धर्म हो</span>
          </div>
       </div>
    </div>
  );
};
