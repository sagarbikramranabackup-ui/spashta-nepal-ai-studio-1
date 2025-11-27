import React from 'react';
import { Link } from 'react-router-dom';
import { Cause } from '../../types';

export const CauseCard: React.FC<{ cause: Cause }> = ({ cause }) => {
  const percent = Math.round((cause.raisedAmount / cause.targetAmount) * 100);
  
  return (
    <Link to={`/causes/${cause.id}`} className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100 overflow-hidden flex flex-col h-full hover:-translate-y-1">
      <div className="aspect-[4/3] relative overflow-hidden">
        <img 
          src={cause.image} 
          alt={cause.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        />
        <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full border border-white/20">
            {cause.location}
        </div>
        {cause.isPunyaKosh && (
          <div className="absolute top-3 right-3 bg-nepal-gold text-stone-900 text-xs font-bold px-3 py-1 rounded-full flex items-center shadow-lg">
             <span className="mr-1">✨</span> PUNYA
          </div>
        )}
      </div>
      
      <div className="p-6 flex-grow flex flex-col">
        <div className="mb-3">
           <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-stone-100 text-stone-500`}>
              {cause.category}
           </span>
        </div>
        <h3 className="font-display font-semibold text-xl text-stone-800 mb-2 leading-tight group-hover:text-nepal-red transition-colors">
          {cause.nepaliTitle}
        </h3>
        <p className="text-sm text-stone-500 mb-6 flex-grow line-clamp-2">{cause.title}</p>
        
        <div className="mt-auto space-y-3">
          <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full ${cause.isPunyaKosh ? 'bg-gradient-to-r from-amber-400 to-amber-600' : 'bg-nepal-red'}`} 
              style={{ width: `${percent}%` }}
            />
          </div>
          <div className="flex justify-between items-end">
             <div>
                <div className="text-xs text-stone-400 uppercase font-bold">Raised</div>
                <div className="text-lg font-bold text-stone-800">रु {cause.raisedAmount.toLocaleString()}</div>
             </div>
             <div className="text-right">
                <div className="text-xs text-stone-400 uppercase font-bold">Target</div>
                <div className="text-sm font-medium text-stone-600">रु {(cause.targetAmount/100000).toFixed(1)} Lakhs</div>
             </div>
          </div>
        </div>
      </div>
    </Link>
  );
};