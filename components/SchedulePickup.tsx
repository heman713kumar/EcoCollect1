import React, { useState } from 'react';
import { WASTE_CATEGORIES, TIME_SLOTS } from '../constants';
import { PickupSchedule } from '../types';
import { Check, Info, Camera, Calendar } from 'lucide-react';
import { analyzeImpact } from '../services/geminiService';

interface SchedulePickupProps {
  onSchedule: (pickup: PickupSchedule) => void;
}

const SchedulePickup: React.FC<SchedulePickupProps> = ({ onSchedule }) => {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [estimatedWeight, setEstimatedWeight] = useState<number>(5);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);

  const toggleCategory = (id: string) => {
    setSelectedCategories(prev => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const handleAnalysis = async () => {
      if (selectedCategories.length === 0) return;
      setLoading(true);
      const catNames = WASTE_CATEGORIES.filter(c => selectedCategories.includes(c.id)).map(c => c.name);
      const result = await analyzeImpact(catNames);
      setAnalysis(result);
      setLoading(false);
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime || selectedCategories.length === 0) return;

    const newPickup: PickupSchedule = {
      id: Date.now().toString(),
      date: new Date(selectedDate),
      timeSlot: selectedTime,
      categories: selectedCategories,
      status: 'scheduled',
      estimatedWeight,
      notes
    };

    onSchedule(newPickup);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-emerald-50 p-6 md:p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Schedule a Pickup</h2>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Waste Categories */}
          <section>
            <div className="flex justify-between items-center mb-4">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Select Waste Categories</label>
              <button 
                type="button" 
                onClick={handleAnalysis}
                disabled={selectedCategories.length === 0 || loading}
                className="text-xs text-emerald-600 hover:text-emerald-700 font-medium disabled:opacity-50"
              >
                {loading ? "Analyzing..." : "Analyze Impact ✨"}
              </button>
            </div>
            
            {analysis && (
                 <div className="mb-4 bg-emerald-50 border border-emerald-100 p-3 rounded-lg text-sm text-emerald-800 animate-fade-in">
                     <p><strong>✨ Eco Insight:</strong> {analysis}</p>
                 </div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {WASTE_CATEGORIES.map((category) => {
                const isSelected = selectedCategories.includes(category.id);
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => toggleCategory(category.id)}
                    className={`relative p-4 rounded-xl border-2 transition-all text-left group ${
                      isSelected
                        ? `border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500`
                        : 'border-gray-100 hover:border-emerald-200 bg-white'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-2 right-2 bg-emerald-500 text-white p-0.5 rounded-full">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                    <div className={`${isSelected ? 'text-emerald-600' : 'text-gray-400 group-hover:text-emerald-500'} mb-3`}>
                      {category.icon}
                    </div>
                    <h3 className={`font-semibold text-sm mb-1 ${isSelected ? 'text-gray-900' : 'text-gray-700'}`}>
                      {category.name}
                    </h3>
                    <p className="text-xs text-gray-500 line-clamp-2">{category.description}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Date & Time */}
          <section className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide mb-3">Pickup Date</label>
              <div className="relative">
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  required
                />
                <Calendar className="absolute left-3 top-3.5 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide mb-3">Time Slot</label>
              <select
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-white"
                required
              >
                <option value="">Select a time</option>
                {TIME_SLOTS.map(slot => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
            </div>
          </section>

          {/* Details */}
          <section>
            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide mb-3">
                Estimated Weight (kg)
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={estimatedWeight}
                  onChange={(e) => setEstimatedWeight(parseInt(e.target.value))}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <span className="w-16 text-center font-bold text-lg text-emerald-700 border border-emerald-100 rounded-lg py-1 bg-emerald-50">
                  {estimatedWeight} kg
                </span>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide mb-3">
                Photo (Optional)
              </label>
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Camera className="w-8 h-8 text-gray-400 mb-2" />
                  <p className="text-sm text-gray-500">Click to upload photo of waste</p>
                </div>
                <input type="file" className="hidden" accept="image/*" />
              </label>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide mb-3">
                Special Instructions
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all resize-none h-24"
                placeholder="Gate code, beware of dog, etc."
              ></textarea>
            </div>
          </section>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={!selectedDate || !selectedTime || selectedCategories.length === 0}
              className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-emerald-200 transition-all transform active:scale-95"
            >
              Confirm Schedule
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SchedulePickup;