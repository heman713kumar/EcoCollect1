import React, { useState } from 'react';
import { User, UserType } from '../types';
import { Building2, User as UserIcon, ArrowRight } from 'lucide-react';

interface AuthProps {
  onLogin: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [type, setType] = useState<UserType>('individual');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const mockUser: User = {
      id: Date.now().toString(),
      name: name,
      type: type,
      address: '123 Green Street, Eco City',
      impactScore: type === 'business' ? 1500 : 245
    };
    onLogin(mockUser);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome to EcoCollect</h1>
          <p className="text-gray-500">Your partner in sustainable waste management</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setType('individual')}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                  type === 'individual'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                    : 'border-gray-200 hover:border-emerald-200 text-gray-600'
                }`}
              >
                <UserIcon className="w-8 h-8 mb-2" />
                <span className="font-medium">Individual</span>
              </button>
              <button
                type="button"
                onClick={() => setType('business')}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                  type === 'business'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                    : 'border-gray-200 hover:border-emerald-200 text-gray-600'
                }`}
              >
                <Building2 className="w-8 h-8 mb-2" />
                <span className="font-medium">Business</span>
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              {type === 'individual' ? 'Full Name' : 'Company Name'}
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
              placeholder={type === 'individual' ? 'John Doe' : 'Acme Corp'}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 group"
          >
            Start Recycling
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Auth;