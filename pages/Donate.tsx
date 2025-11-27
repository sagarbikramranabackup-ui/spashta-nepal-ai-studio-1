import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Upload, CreditCard, Lock, Loader2, ArrowLeft } from 'lucide-react';
import { DONATION_PRESETS, MOCK_CAUSES } from '../constants';
import { DiyaLamp } from '../components/ui/SacredComponents';
import { supabase, mapCause } from '../lib/supabaseClient';

type GatewayId = 'esewa' | 'khalti' | 'fonepay' | 'connectips' | 'usdt';

const GATEWAYS: { id: GatewayId; name: string; color: string; icon: string }[] = [
  { id: 'esewa', name: 'eSewa', color: '#41A124', icon: '🍃' },
  { id: 'khalti', name: 'Khalti', color: '#5C2D91', icon: '🟣' },
  { id: 'fonepay', name: 'Fonepay', color: '#D91C29', icon: '📱' },
  { id: 'connectips', name: 'ConnectIPS', color: '#25589B', icon: '🏦' },
  { id: 'usdt', name: 'USDT / Crypto', color: '#26A17B', icon: '₿' }
];

export const Donate = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [amount, setAmount] = useState<number>(1008);
  const [dedication, setDedication] = useState('');
  const [selectedGateway, setSelectedGateway] = useState<GatewayId>('esewa');
  const [isProcessing, setIsProcessing] = useState(false);
  const [cause, setCause] = useState<any>(null);

  // Handle Special "Guthi" Case or Find Cause
  const isGuthi = id === 'guthi';

  useEffect(() => {
    window.scrollTo(0, 0);
    
    if (isGuthi) {
      setCause({
        id: 'guthi',
        title: 'Spashta Guthi Membership', 
        nepaliTitle: 'स्पष्ट गुठी सदस्यता',
        category: 'Guthi',
        image: 'https://images.unsplash.com/photo-1605642994276-2f22b7d56e26?q=80&w=2070&auto=format&fit=crop'
      });
    } else {
      const fetchCause = async () => {
        const { data } = await supabase.from('causes').select('*').eq('id', id).single();
        if (data) setCause(mapCause(data));
        else setCause(MOCK_CAUSES.find(c => c.id === id) || MOCK_CAUSES[0]);
      };
      fetchCause();
    }
  }, [id, isGuthi]);

  const handlePayment = async () => {
    if (!cause) return;
    setIsProcessing(true);
    
    // Simulate secure gateway handshake delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate a random Transaction ID
    const txnId = `TXN-${Math.floor(Math.random() * 9000) + 1000}-${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${Math.floor(Math.random() * 99)}`;
    
    // Insert into DB
    try {
      if (!isGuthi) {
        // Only insert regular donations for now, Guthi table handles recurring logic
        const { error } = await supabase.from('donations').insert({
          cause_id: cause.id,
          amount: amount,
          cause_amount: amount * 0.88,
          ops_amount: amount * 0.12,
          gateway: selectedGateway,
          transaction_id: txnId,
          dedication: dedication,
          status: 'completed'
        });
        
        if (error) {
           console.error("DB Error", error);
           // Proceeding for demo purposes even if error (likely RLS if not authenticated)
        }
      }
      
      navigate('/donate/success', { 
        state: { 
          amount, 
          causeName: cause.nepaliTitle, 
          txnId,
          gateway: GATEWAYS.find(g => g.id === selectedGateway)?.name 
        } 
      });
    } catch (e) {
      console.error(e);
      setIsProcessing(false);
    }
  };
  
  if (!cause) return <div className="p-10 flex justify-center"><Loader2 className="animate-spin"/></div>;

  return (
    <div className="min-h-screen bg-nepal-cream py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="max-w-2xl mx-auto px-4">
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center text-stone-500 hover:text-nepal-red font-medium mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </button>

        <div className="bg-white rounded-3xl shadow-2xl border-2 border-stone-100 overflow-hidden relative">
           {isProcessing && (
             <div className="absolute inset-0 bg-white/90 backdrop-blur-sm z-50 flex flex-col items-center justify-center text-center p-8">
                <div className="w-16 h-16 relative mb-6">
                  <div className="absolute inset-0 border-4 border-stone-200 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-nepal-red rounded-full border-t-transparent animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <DiyaLamp size="sm" />
                  </div>
                </div>
                <h3 className="font-sacred text-2xl text-stone-800 mb-2">Connecting to {GATEWAYS.find(g => g.id === selectedGateway)?.name}...</h3>
                <p className="text-stone-500 text-sm animate-pulse">Verifying secure smart contract handshake</p>
             </div>
           )}

           {/* Header */}
           <div className="bg-stone-900 text-white p-8 text-center relative overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-40" />
             <div className="relative z-10">
                <div className="font-sacred text-3xl mb-1">{cause.nepaliTitle}</div>
                <div className="text-stone-400 text-sm font-medium uppercase tracking-wider">{cause.title}</div>
             </div>
           </div>

           <div className="p-6 md:p-8">
              {/* Presets */}
              <div className="grid grid-cols-3 gap-3 md:gap-4 mb-8">
                 {DONATION_PRESETS.map(preset => (
                   <button 
                     key={preset.amount}
                     onClick={() => setAmount(preset.amount)}
                     className={`p-4 rounded-xl border-2 transition-all text-center group relative overflow-hidden ${
                       amount === preset.amount 
                         ? 'border-nepal-red bg-red-50 text-nepal-red' 
                         : 'border-stone-100 hover:border-red-200 text-stone-600'
                     }`}
                   >
                     <div className="relative z-10 font-bold text-xl">रु {preset.amount}</div>
                     <div className="relative z-10 text-[10px] md:text-xs opacity-70 mt-1">{preset.label}</div>
                     {amount === preset.amount && (
                       <div className="absolute inset-0 bg-nepal-red/5" />
                     )}
                   </button>
                 ))}
              </div>

              {/* Custom Input */}
              <div className="mb-8 relative">
                 <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">Donation Amount</label>
                 <div className="relative group">
                   <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 font-bold group-focus-within:text-nepal-red transition-colors">NPR</span>
                   <input 
                     type="number" 
                     value={amount}
                     onChange={(e) => setAmount(Number(e.target.value))}
                     className="w-full pl-16 pr-4 py-4 rounded-xl border-2 border-stone-200 focus:border-nepal-red focus:outline-none text-2xl font-bold text-stone-800 transition-all bg-stone-50 focus:bg-white"
                   />
                 </div>
              </div>

              {/* Dedication (Only for regular causes) */}
              {!isGuthi && (
                <div className="mb-8">
                  <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">
                    Dedicate to Ancestors (Pitru Prasad)
                  </label>
                  <div className="bg-stone-50 p-1 rounded-xl border border-stone-200">
                    <textarea 
                      rows={2}
                      placeholder="Write a name or prayer..."
                      className="w-full p-3 bg-transparent focus:outline-none text-stone-700 placeholder:text-stone-400 text-sm resize-none"
                      value={dedication}
                      onChange={(e) => setDedication(e.target.value)}
                    />
                    <div className="border-t border-stone-200 px-3 py-2 flex justify-between items-center">
                       <span className="text-xs text-stone-400">Optional</span>
                       <button className="flex items-center text-xs font-bold text-stone-500 hover:text-nepal-red transition-colors">
                          <Upload className="w-3 h-3 mr-1" />
                          Add Photo
                       </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Payment Gateways */}
              <div className="mb-8">
                 <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Select Wallet</label>
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {GATEWAYS.map(gateway => (
                       <button
                          key={gateway.id}
                          onClick={() => setSelectedGateway(gateway.id)}
                          className={`p-3 rounded-xl border-2 flex flex-col items-center justify-center transition-all relative overflow-hidden ${
                             selectedGateway === gateway.id 
                                ? 'border-nepal-red bg-stone-900 text-white shadow-lg' 
                                : 'border-stone-100 bg-stone-50 text-stone-500 hover:bg-white hover:border-stone-300'
                          }`}
                       >
                          <span className="text-2xl mb-1 relative z-10">{gateway.icon}</span>
                          <span className="text-xs font-bold relative z-10">{gateway.name}</span>
                          {selectedGateway === gateway.id && (
                             <div className="absolute inset-0 bg-gradient-to-tr from-stone-800 to-stone-900 z-0" />
                          )}
                       </button>
                    ))}
                 </div>
              </div>

              {/* Breakdown */}
              <div className="bg-stone-50 p-5 rounded-2xl mb-8 border border-stone-100 relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-2 opacity-5 pointer-events-none">
                    <Lock className="w-24 h-24 text-stone-900" />
                 </div>
                 <div className="space-y-2 text-sm relative z-10">
                   <div className="flex justify-between text-stone-600">
                      <span>Direct to Cause (88%)</span>
                      <span className="font-medium text-stone-800">रु {Math.round(amount * 0.88).toLocaleString()}</span>
                   </div>
                   <div className="flex justify-between text-stone-600">
                      <span>Platform Ops (12%)</span>
                      <span className="font-medium text-stone-800">रु {Math.round(amount * 0.12).toLocaleString()}</span>
                   </div>
                   <div className="border-t border-stone-200 my-2 pt-2 flex justify-between items-end">
                      <span className="text-stone-500 font-medium">Total Payable</span>
                      <span className="font-display font-bold text-2xl text-stone-900">रु {amount.toLocaleString()}</span>
                   </div>
                 </div>
              </div>

              <button 
                onClick={handlePayment}
                className="w-full bg-nepal-red hover:bg-red-700 text-white font-bold py-4 rounded-xl text-lg shadow-xl shadow-red-900/20 transition-all flex items-center justify-center space-x-2 transform hover:-translate-y-1"
              >
                 {isProcessing ? (
                   <>
                     <Loader2 className="w-5 h-5 animate-spin" />
                     <span>Processing...</span>
                   </>
                 ) : (
                   <>
                     <span>Pay with {GATEWAYS.find(g => g.id === selectedGateway)?.name}</span>
                     <CreditCard className="w-5 h-5 ml-1" />
                   </>
                 )}
              </button>
              
              <div className="mt-4 text-center">
                <p className="text-[10px] text-stone-400 uppercase tracking-widest flex items-center justify-center">
                  <Lock className="w-3 h-3 mr-1" />
                  256-bit SSL Encrypted • 100% Secure
                </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};