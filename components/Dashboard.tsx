import React from 'react';
import { User, ImpactStats, PickupSchedule } from '../types';
import { 
  Leaf, 
  Trash2, 
  Zap, 
  TreePine, 
  ArrowRight, 
  Calendar, 
  MapPin, 
  Plus
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

interface DashboardProps {
  user: User;
  stats: ImpactStats;
  upcomingPickup?: PickupSchedule;
  onScheduleClick: () => void;
}

const mockChartData = [
  { name: 'Mon', kg: 4 },
  { name: 'Tue', kg: 3 },
  { name: 'Wed', kg: 7 },
  { name: 'Thu', kg: 2 },
  { name: 'Fri', kg: 6 },
  { name: 'Sat', kg: 8 },
  { name: 'Sun', kg: 5 },
];

const Dashboard: React.FC<DashboardProps> = ({ user, stats, upcomingPickup, onScheduleClick }) => {
  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Hello, {user.name}! 👋</h2>
          <p className="text-gray-500">Here's your environmental impact summary.</p>
        </div>
        <button
          onClick={onScheduleClick}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-colors shadow-lg shadow-emerald-200"
        >
          <Plus className="w-5 h-5" />
          Schedule Pickup
        </button>
      </header>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-emerald-50">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-100 text-green-600 rounded-lg">
              <Trash2 className="w-5 h-5" />
            </div>
            <span className="text-sm text-gray-500 font-medium">Collected</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{stats.totalWasteCollected} kg</p>
          <p className="text-xs text-green-600 flex items-center mt-1">
            <span className="bg-green-100 rounded px-1 mr-1">↑ 12%</span> vs last month
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-emerald-50">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <Leaf className="w-5 h-5" />
            </div>
            <span className="text-sm text-gray-500 font-medium">CO2 Saved</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{stats.co2Saved} kg</p>
          <p className="text-xs text-blue-600 flex items-center mt-1">
            Equivalent to {Math.round(stats.co2Saved * 0.4)} car miles
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-emerald-50">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-yellow-100 text-yellow-600 rounded-lg">
              <Zap className="w-5 h-5" />
            </div>
            <span className="text-sm text-gray-500 font-medium">Energy Gen.</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{stats.energyGenerated} kWh</p>
          <p className="text-xs text-gray-400 mt-1">From waste-to-energy</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-emerald-50">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
              <TreePine className="w-5 h-5" />
            </div>
            <span className="text-sm text-gray-500 font-medium">Trees Saved</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{stats.treesSaved}</p>
          <p className="text-xs text-gray-400 mt-1">Through paper recycling</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Upcoming Pickup Card */}
        <div className="lg:col-span-1 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-lg">Next Pickup</h3>
              {upcomingPickup && (
                <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm">
                  {upcomingPickup.status === 'scheduled' ? 'Scheduled' : 'On Route'}
                </span>
              )}
            </div>

            {upcomingPickup ? (
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-emerald-100 text-xs uppercase font-bold tracking-wider">Date & Time</p>
                    <p className="font-semibold">{upcomingPickup.date.toDateString()}</p>
                    <p className="text-sm text-emerald-50">{upcomingPickup.timeSlot}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-emerald-100 text-xs uppercase font-bold tracking-wider">Location</p>
                    <p className="text-sm text-emerald-50">{user.address}</p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-white/10">
                  <p className="text-xs text-emerald-100 mb-2">Waste Categories</p>
                  <div className="flex flex-wrap gap-2">
                    {upcomingPickup.categories.map(cat => (
                      <span key={cat} className="text-xs bg-white text-emerald-800 px-2 py-1 rounded-md font-medium capitalize">
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="bg-white/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Calendar className="w-6 h-6" />
                </div>
                <p className="mb-4">No upcoming pickups</p>
                <button 
                  onClick={onScheduleClick}
                  className="bg-white text-emerald-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-emerald-50 transition-colors"
                >
                  Book Now
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Activity Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-emerald-50">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-lg text-gray-800">Weekly Activity</h3>
            <select className="text-sm border-none bg-gray-50 text-gray-500 rounded-lg px-3 py-1 outline-none">
              <option>This Week</option>
              <option>Last Week</option>
            </select>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockChartData}>
                <defs>
                  <linearGradient id="colorKg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="kg" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorKg)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;