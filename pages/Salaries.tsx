import React from 'react';
import { TEAM } from '../constants';
import { SectionHeader } from '../components/ui/SacredComponents';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { ShieldCheck, Server, RefreshCw } from 'lucide-react';

interface CustomizedLabelProps {
  cx: number;
  cy: number;
  midAngle: number;
  innerRadius: number;
  outerRadius: number;
  percent: number;
}

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: CustomizedLabelProps) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" className="font-bold">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const data = [
  { name: 'Direct to Cause', value: 88, color: '#DC143C' },
  { name: 'Operations & Salaries', value: 12, color: '#1c1917' },
];

export const Salaries = () => {
  return (
    <div className="bg-nepal-cream min-h-screen py-16 animate-in fade-in duration-700">
      <div className="max-w-7xl mx-auto px-4">
        {/* Live Status Indicator */}
        <div className="flex justify-center mb-8">
           <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full border border-stone-200 shadow-sm text-xs font-bold uppercase tracking-widest text-stone-500">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span>Live Smart Contract Connection</span>
              <span className="text-stone-300">|</span>
              <span className="text-stone-400">Block #189244</span>
           </div>
        </div>

        <SectionHeader title="Public Ledger" subtitle="We believe transparency starts with us." />

        {/* The Split Graph */}
        <div className="mb-20 bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-stone-100 flex flex-col md:flex-row items-center justify-center gap-12 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-nepal-red via-stone-800 to-nepal-gold" />
            
            <div className="h-64 w-64 flex-shrink-0 relative">
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                    <Pie
                      data={data}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={renderCustomizedLabel}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      stroke="none"
                    >
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
                 </PieChart>
               </ResponsiveContainer>
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-32 h-32 rounded-full bg-white/10 blur-xl" />
               </div>
            </div>

            <div className="max-w-md">
                <div className="flex items-center space-x-2 text-nepal-red mb-2">
                   <ShieldCheck className="w-5 h-5" />
                   <span className="font-bold text-sm uppercase tracking-wider">Hard-Coded Limit</span>
                </div>
                <h3 className="text-3xl font-display font-bold text-stone-800 mb-4">The 12% Operational Cap</h3>
                <p className="text-stone-600 mb-6 leading-relaxed">
                  Unlike traditional NGOs that consume 40-60% in overhead, Spashta Nepal is capped by immutable smart contracts at exactly 12%. 
                  This funds technology, verification visits, and the modest salaries of our team below.
                </p>
                <div className="grid grid-cols-2 gap-4">
                   <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                      <div className="text-2xl font-bold text-nepal-red mb-1">88%</div>
                      <div className="text-xs text-red-600 font-bold uppercase">Direct to Cause</div>
                   </div>
                   <div className="bg-stone-50 p-4 rounded-xl border border-stone-200">
                      <div className="text-2xl font-bold text-stone-800 mb-1">12%</div>
                      <div className="text-xs text-stone-500 font-bold uppercase">Operations</div>
                   </div>
                </div>
            </div>
        </div>

        {/* Team Cards */}
        <div className="mb-8 flex items-center justify-between">
           <h3 className="font-sacred text-2xl text-stone-800">Our Team & Salaries</h3>
           <div className="text-xs text-stone-400 font-medium flex items-center">
              <RefreshCw className="w-3 h-3 mr-1" />
              Last Updated: Today 09:00 AM
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {TEAM.map(member => (
             <div key={member.id} className="bg-white border-2 border-stone-100 p-6 rounded-2xl relative overflow-hidden group hover:border-nepal-gold hover:shadow-lg transition-all duration-300">
                <div className="absolute top-0 right-0 bg-stone-100 text-stone-500 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-bl-lg">
                  Verified Payroll
                </div>
                <div className="flex items-center space-x-4 mb-6">
                   <div className="relative">
                     <img src={member.image} alt={member.name} className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md" />
                     <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                   </div>
                   <div>
                      <div className="font-display font-bold text-lg text-stone-800">{member.name}</div>
                      <div className="text-sm text-stone-500 font-medium">{member.role}</div>
                   </div>
                </div>
                <div className="bg-stone-50 p-4 rounded-xl flex justify-between items-center border border-stone-100 group-hover:bg-amber-50 group-hover:border-amber-100 transition-colors">
                   <span className="text-stone-500 text-sm font-medium">Monthly Salary</span>
                   <span className="text-stone-800 font-mono font-bold text-lg">रु {member.salary.toLocaleString()}</span>
                </div>
             </div>
           ))}
        </div>

        <div className="mt-16 text-center border-t border-stone-200 pt-8">
           <div className="inline-flex flex-col items-center">
             <Server className="w-6 h-6 text-stone-300 mb-2" />
             <p className="text-stone-400 text-sm">
               Next third-party payroll audit scheduled for: <span className="text-stone-800 font-medium">Baisakh 1, 2083</span>
             </p>
           </div>
        </div>
      </div>
    </div>
  );
};