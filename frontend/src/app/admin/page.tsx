import { Building2, MessageSquare, TrendingUp, Users } from 'lucide-react';

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Properties', value: '24', icon: Building2, trend: '+2 this week' },
    { label: 'New Leads', value: '156', icon: MessageSquare, trend: '+12 today' },
    { label: 'Views', value: '2.4k', icon: TrendingUp, trend: '+15% from last month' },
    { label: 'Active Agents', value: '3', icon: Users, trend: 'All online' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Welcome back, Admin</h1>
        <p className="text-[#171717]/50 mt-1">Here's what's happening with your properties today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card p-6 rounded-sm border border-[#171717]/5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="bg-[#BFA16A]/10 p-3 rounded-full">
                <stat.icon className="text-[#BFA16A]" size={24} />
              </div>
              <span className="text-[10px] font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded-sm uppercase tracking-widest">
                {stat.trend}
              </span>
            </div>
            <div>
              <div className="text-3xl font-bold">{stat.value}</div>
              <p className="text-xs text-[#171717]/50 uppercase tracking-widest font-bold mt-1">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card rounded-sm border border-[#171717]/5 overflow-hidden">
          <div className="p-6 border-b border-[#171717]/5 flex items-center justify-between">
            <h3 className="font-bold">Recent Leads</h3>
            <button className="text-xs text-[#BFA16A] font-bold uppercase hover:underline">View All</button>
          </div>
          <div className="p-0">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-[#171717]/5 text-[#171717]/50 uppercase text-[10px] font-bold tracking-widest">
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Phone</th>
                  <th className="px-6 py-4">Property</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[1, 2, 3, 4, 5].map(i => (
                  <tr key={i} className="hover:bg-[#171717]/5 transition-all cursor-pointer">
                    <td className="px-6 py-4 font-medium">Ahmed Khan</td>
                    <td className="px-6 py-4 text-[#171717]/70">+971 50 123 4567</td>
                    <td className="px-6 py-4 text-[#171717]/70">Creek Palace</td>
                    <td className="px-6 py-4">
                      <span className="bg-yellow-500/10 text-yellow-500 px-2 py-1 rounded-sm text-[10px] font-bold uppercase">Pending</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card rounded-sm border border-[#171717]/5 p-6">
           <h3 className="font-bold mb-6">Quick Actions</h3>
           <div className="space-y-4">
              <button className="w-full btn-gold">Add New Property</button>
              <button className="w-full border border-[#171717]/10 py-3 rounded-sm text-sm font-bold hover:bg-[#171717]/5 transition-all">Update Settings</button>
              <button className="w-full border border-[#171717]/10 py-3 rounded-sm text-sm font-bold hover:bg-[#171717]/5 transition-all">Export Leads</button>
           </div>
        </div>
      </div>
    </div>
  );
}
