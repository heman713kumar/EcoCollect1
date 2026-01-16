import React from 'react';
import { ImpactStats, Achievement } from '../types';
import { MOCK_ACHIEVEMENTS } from '../constants';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, PieChart, Pie } from 'recharts';
import { Lock, Unlock, Share2, Award } from 'lucide-react';

interface ImpactTrackerProps {
  stats: ImpactStats;
}

const ImpactTracker: React.FC<ImpactTrackerProps> = ({ stats }) => {
  const pieData = [
    { name: 'Organic', value: 40, color: '#4ade80' },
    { name: 'Recyclable', value: 30, color: '#60a5fa' },
    { name: 'E-Waste', value: 10, color: '#c084fc' },
    { name: 'General', value: 20, color: '#9ca3af' },
  ];

  const barData = [
    { name: 'Jan', saved: 20 },
    { name: 'Feb', saved: 35 },
    { name: 'Mar', saved: 45 },
    { name: 'Apr', saved: 30 },
    { name: 'May', saved: 50 },
    { name: 'Jun', saved: stats.co2Saved > 50 ? stats.co2Saved - 50 : 60 },
  ];

  return (
    <div className="space-y-8">
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Waste Composition Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-emerald-50">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Waste Diversion Breakdown</h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-4 flex-wrap">
            {pieData.map((entry) => (
              <div key={entry.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                <span className="text-xs text-gray-500">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CO2 Savings Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-emerald-50">
          <h3 className="text-lg font-bold text-gray-800 mb-6">CO₂ Savings Trend (kg)</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="saved" fill="#10b981" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Gamification / Achievements */}
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-emerald-50">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <Award className="w-6 h-6 text-yellow-500" />
              Achievements
            </h3>
            <p className="text-gray-500 text-sm">Unlock badges by consistent recycling.</p>
          </div>
          <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full font-bold text-sm">
            Level 3 Recycler
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_ACHIEVEMENTS.map((achievement) => (
            <div 
              key={achievement.id}
              className={`relative p-5 rounded-xl border-2 transition-all ${
                achievement.unlocked 
                  ? 'border-emerald-100 bg-gradient-to-br from-white to-emerald-50/30' 
                  : 'border-gray-100 bg-gray-50 grayscale opacity-80'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-full ${achievement.unlocked ? 'bg-white shadow-md' : 'bg-gray-200'}`}>
                  {achievement.icon}
                </div>
                {achievement.unlocked ? (
                  <Unlock className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Lock className="w-4 h-4 text-gray-400" />
                )}
              </div>
              
              <h4 className="font-bold text-gray-800 mb-1">{achievement.title}</h4>
              <p className="text-xs text-gray-500 mb-4 h-8">{achievement.description}</p>
              
              <div className="relative pt-2">
                <div className="overflow-hidden h-2 mb-1 text-xs flex rounded-full bg-gray-200">
                  <div 
                    style={{ width: `${achievement.progress}%` }} 
                    className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${
                        achievement.unlocked ? 'bg-emerald-500' : 'bg-gray-400'
                    }`}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-400">
                  <span>{achievement.progress}%</span>
                  <span>{achievement.threshold}</span>
                </div>
              </div>

              {achievement.unlocked && (
                <button className="mt-4 w-full flex items-center justify-center gap-2 text-xs font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
                  <Share2 className="w-3 h-3" /> Share
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImpactTracker;