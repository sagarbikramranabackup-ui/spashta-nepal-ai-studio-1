import React from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { SectionHeader } from '../components/ui/SacredComponents';
import { CheckCircle2, Circle, MapPin } from 'lucide-react';

interface TimelineItemProps {
  title: string;
  date: string;
  status: 'completed' | 'active' | 'pending';
  isLast?: boolean;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ title, date, status, isLast = false }) => {
  const isCompleted = status === 'completed';
  const isActive = status === 'active';
  
  return (
    <div className="flex relative pb-12">
      {!isLast && (
        <div className={`absolute left-5 top-10 bottom-0 w-0.5 ${isCompleted ? 'bg-green-500' : 'bg-stone-200'}`} />
      )}
      <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-4 ${
         isCompleted ? 'bg-green-500 border-green-100 text-white' : 
         isActive ? 'bg-white border-nepal-blue text-nepal-blue animate-pulse' : 'bg-white border-stone-200 text-stone-300'
      }`}>
         {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
      </div>
      <div className="ml-6 pt-1">
         <h4 className={`font-bold text-lg ${isCompleted || isActive ? 'text-stone-800' : 'text-stone-400'}`}>{title}</h4>
         <p className="text-sm text-stone-500">{date}</p>
         {isActive && <div className="mt-2 text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded inline-block">Processing...</div>}
      </div>
    </div>
  );
};

export const Track = () => {
  const { id } = useParams();
  const location = useLocation();
  const state = location.state as { amount: number, causeName: string, gateway: string } | null;

  // Fallback mock data if accessed directly
  const data = state || {
    amount: 1008,
    causeName: 'General Fund',
    gateway: 'eSewa'
  };
  
  const causeAmount = Math.round(data.amount * 0.88);
  const opsAmount = Math.round(data.amount * 0.12);

  return (
    <div className="min-h-screen bg-nepal-cream py-12 animate-in fade-in duration-700">
       <div className="max-w-3xl mx-auto px-4">
          <SectionHeader title="Paisa Journey" subtitle={`Tracking ID: ${id || 'Unknown'}`} />
          
          <div className="bg-white rounded-3xl shadow-xl border border-stone-200 overflow-hidden">
             <div className="p-8">
                <TimelineItem title="Donation Received" date="Just now" status="completed" />
                <div className="ml-16 mb-8 p-4 bg-green-50 rounded-lg border border-green-100 text-sm text-green-800">
                   <strong>Rs. {data.amount.toLocaleString()}</strong> verified via {data.gateway}.
                </div>
                
                <TimelineItem title="Smart Contract Split (88/12)" date="Just now" status="completed" />
                <div className="ml-16 mb-8 grid grid-cols-2 gap-4">
                   <div className="bg-red-50 p-3 rounded border border-red-100 text-center">
                      <div className="text-xs text-red-500 uppercase">Cause (88%)</div>
                      <div className="font-bold text-red-900">Rs. {causeAmount.toLocaleString()}</div>
                   </div>
                   <div className="bg-stone-100 p-3 rounded border border-stone-200 text-center">
                      <div className="text-xs text-stone-500 uppercase">Ops (12%)</div>
                      <div className="font-bold text-stone-900">Rs. {opsAmount.toLocaleString()}</div>
                   </div>
                </div>

                <TimelineItem title={`Disbursement to ${state ? state.causeName : 'Cause'}`} date="Pending Batch #492" status="active" />
                <TimelineItem title="Field Verification" date="Estimated: 2 days" status="pending" isLast />
             </div>
             
             {/* Map Placeholder */}
             <div className="h-64 bg-stone-100 relative grayscale">
                <img src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2071&auto=format&fit=crop" className="w-full h-full object-cover opacity-50" alt="Map Location" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-lg text-sm font-medium shadow-sm flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-nepal-red" />
                      <span>Funds moving to verified location</span>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};