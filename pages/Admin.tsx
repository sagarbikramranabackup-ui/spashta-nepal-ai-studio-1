import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  DollarSign, 
  FileText, 
  Settings, 
  Activity,
  AlertCircle,
  MoreVertical,
  LucideIcon
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ChartDataPoint {
  name: string;
  value: number;
}

const CHART_DATA: ChartDataPoint[] = [
  { name: 'Sun', value: 4000 },
  { name: 'Mon', value: 3000 },
  { name: 'Tue', value: 2000 },
  { name: 'Wed', value: 2780 },
  { name: 'Thu', value: 1890 },
  { name: 'Fri', value: 2390 },
  { name: 'Sat', value: 3490 },
];

interface Transaction {
  id: string;
  user: string;
  amount: number;
  cause: string;
  status: 'verified' | 'pending';
}

const RECENT_TXNS: Transaction[] = [
  { id: 'TXN-992', user: 'Ram K.', amount: 5000, cause: 'Patan Temple', status: 'verified' },
  { id: 'TXN-993', user: 'Sita D.', amount: 108, cause: 'General Fund', status: 'verified' },
  { id: 'TXN-994', user: 'Anonymous', amount: 15000, cause: 'Emergency Health', status: 'pending' },
  { id: 'TXN-995', user: 'Hari B.', amount: 1008, cause: 'Patan Temple', status: 'verified' },
];

interface SidebarItemProps {
  icon: LucideIcon;
  label: string;
  active?: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon: Icon, label, active = false }) => (
  <div className={`flex items-center space-x-3 px-4 py-3 rounded-lg cursor-pointer transition-colors ${active ? 'bg-nepal-red text-white' : 'text-stone-400 hover:bg-stone-800 hover:text-white'}`}>
    <Icon className="w-5 h-5" />
    <span className="font-medium text-sm">{label}</span>
  </div>
);

export const Admin = () => {
  return (
    <div className="flex min-h-screen bg-stone-950 text-stone-200 font-sans">
      {/* Sidebar */}
      <div className="w-64 border-r border-stone-800 bg-stone-950 hidden md:flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-stone-800">
          <div className="w-6 h-6 bg-nepal-red rounded-full flex items-center justify-center mr-3">
             <div className="w-2 h-2 bg-white rounded-full" />
          </div>
          <span className="font-display font-bold text-xl tracking-wide text-white">SPASHTA <span className="text-stone-600 text-xs align-top">ADMIN</span></span>
        </div>
        
        <div className="p-4 space-y-2 flex-1">
          <SidebarItem icon={LayoutDashboard} label="Overview" active />
          <SidebarItem icon={FileText} label="Causes & Verify" />
          <SidebarItem icon={DollarSign} label="Financials" />
          <SidebarItem icon={Users} label="Donors" />
          <SidebarItem icon={Activity} label="Live Operations" />
        </div>
        
        <div className="p-4 border-t border-stone-800">
          <SidebarItem icon={Settings} label="System Settings" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="h-16 border-b border-stone-800 flex items-center justify-between px-8 bg-stone-950 sticky top-0 z-20">
           <h2 className="font-bold text-lg text-white">Dashboard Overview</h2>
           <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-xs text-stone-400">
                 <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                 <span>System Healthy</span>
              </div>
              <div className="w-8 h-8 bg-stone-800 rounded-full border border-stone-700" />
           </div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto">
           {/* Stats Row */}
           <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-stone-900 p-6 rounded-xl border border-stone-800">
                 <div className="flex justify-between items-start mb-4">
                    <div className="bg-stone-800 p-2 rounded-lg text-stone-400"><DollarSign className="w-5 h-5" /></div>
                    <span className="text-green-500 text-xs font-bold">+12%</span>
                 </div>
                 <div className="text-2xl font-bold text-white mb-1">Rs 24.5L</div>
                 <div className="text-xs text-stone-500 uppercase tracking-wider">Total Raised</div>
              </div>
              
              <div className="bg-stone-900 p-6 rounded-xl border border-stone-800">
                 <div className="flex justify-between items-start mb-4">
                    <div className="bg-stone-800 p-2 rounded-lg text-stone-400"><Users className="w-5 h-5" /></div>
                    <span className="text-green-500 text-xs font-bold">+5%</span>
                 </div>
                 <div className="text-2xl font-bold text-white mb-1">1,204</div>
                 <div className="text-xs text-stone-500 uppercase tracking-wider">Active Donors</div>
              </div>

              <div className="bg-stone-900 p-6 rounded-xl border border-stone-800">
                 <div className="flex justify-between items-start mb-4">
                    <div className="bg-stone-800 p-2 rounded-lg text-stone-400"><Activity className="w-5 h-5" /></div>
                    <span className="text-stone-500 text-xs font-bold">0%</span>
                 </div>
                 <div className="text-2xl font-bold text-white mb-1">12.0%</div>
                 <div className="text-xs text-stone-500 uppercase tracking-wider">Ops Cost Cap</div>
              </div>

              <div className="bg-stone-900 p-6 rounded-xl border border-stone-800">
                 <div className="flex justify-between items-start mb-4">
                    <div className="bg-stone-800 p-2 rounded-lg text-stone-400"><AlertCircle className="w-5 h-5" /></div>
                    <span className="text-amber-500 text-xs font-bold">3 New</span>
                 </div>
                 <div className="text-2xl font-bold text-white mb-1">Pending</div>
                 <div className="text-xs text-stone-500 uppercase tracking-wider">Cause Verifications</div>
              </div>
           </div>

           {/* Chart & Activity */}
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              <div className="lg:col-span-2 bg-stone-900 p-6 rounded-xl border border-stone-800">
                 <h3 className="font-bold text-white mb-6">Donation Volume (Last 7 Days)</h3>
                 <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                       <AreaChart data={CHART_DATA}>
                          <defs>
                             <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#DC143C" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#DC143C" stopOpacity={0}/>
                             </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" vertical={false} />
                          <XAxis dataKey="name" stroke="#555" tick={{fontSize: 12}} />
                          <YAxis stroke="#555" tick={{fontSize: 12}} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#1c1917', borderColor: '#333', color: '#fff' }}
                            itemStyle={{ color: '#fff' }}
                          />
                          <Area type="monotone" dataKey="value" stroke="#DC143C" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
                       </AreaChart>
                    </ResponsiveContainer>
                 </div>
              </div>

              <div className="bg-stone-900 p-6 rounded-xl border border-stone-800">
                 <h3 className="font-bold text-white mb-6">Recent Transactions</h3>
                 <div className="space-y-4">
                    {RECENT_TXNS.map(txn => (
                       <div key={txn.id} className="flex justify-between items-center p-3 bg-stone-950/50 rounded-lg border border-stone-800">
                          <div>
                             <div className="text-sm font-bold text-stone-200">{txn.user}</div>
                             <div className="text-xs text-stone-500">{txn.cause}</div>
                          </div>
                          <div className="text-right">
                             <div className="text-sm font-mono font-bold text-white">Rs {txn.amount}</div>
                             <div className={`text-[10px] uppercase font-bold ${txn.status === 'verified' ? 'text-green-500' : 'text-amber-500'}`}>
                                {txn.status}
                             </div>
                          </div>
                       </div>
                    ))}
                 </div>
                 <button className="w-full mt-4 py-2 text-xs font-bold text-stone-500 hover:text-white border border-stone-800 hover:border-stone-600 rounded-lg transition-colors">
                    View All Transactions
                 </button>
              </div>
           </div>

           {/* Cause Management Lite */}
           <div className="bg-stone-900 rounded-xl border border-stone-800 overflow-hidden">
              <div className="p-6 border-b border-stone-800 flex justify-between items-center">
                 <h3 className="font-bold text-white">Active Causes Management</h3>
                 <button className="bg-nepal-red text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg shadow-red-900/20 hover:bg-red-700 transition">
                    + Add New Cause
                 </button>
              </div>
              <div className="overflow-x-auto">
                 <table className="w-full text-left text-sm text-stone-400">
                    <thead className="bg-stone-950 text-stone-500 uppercase text-xs font-bold">
                       <tr>
                          <th className="px-6 py-4">Cause Name</th>
                          <th className="px-6 py-4">Category</th>
                          <th className="px-6 py-4">Raised</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4"></th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-800">
                       <tr className="hover:bg-stone-800/50 transition-colors">
                          <td className="px-6 py-4 font-bold text-white">Pashupatinath Aarti</td>
                          <td className="px-6 py-4">Religious</td>
                          <td className="px-6 py-4 text-white">94%</td>
                          <td className="px-6 py-4"><span className="bg-green-500/10 text-green-500 px-2 py-1 rounded text-xs font-bold">Active</span></td>
                          <td className="px-6 py-4 text-right"><MoreVertical className="w-4 h-4 ml-auto cursor-pointer" /></td>
                       </tr>
                       <tr className="hover:bg-stone-800/50 transition-colors">
                          <td className="px-6 py-4 font-bold text-white">Dolpa Water Supply</td>
                          <td className="px-6 py-4">Infrastructure</td>
                          <td className="px-6 py-4 text-white">12%</td>
                          <td className="px-6 py-4"><span className="bg-green-500/10 text-green-500 px-2 py-1 rounded text-xs font-bold">Active</span></td>
                          <td className="px-6 py-4 text-right"><MoreVertical className="w-4 h-4 ml-auto cursor-pointer" /></td>
                       </tr>
                    </tbody>
                 </table>
              </div>
           </div>
        </main>
      </div>
    </div>
  );
};