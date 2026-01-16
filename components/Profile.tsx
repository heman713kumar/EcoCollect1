import React from 'react';
import { User } from '../types';
import { UserCircle, MapPin, Settings, Bell, Shield } from 'lucide-react';

interface ProfileProps {
  user: User;
}

const Profile: React.FC<ProfileProps> = ({ user }) => {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-emerald-50 flex items-center gap-6">
        <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-4xl font-bold">
          {user.name.charAt(0)}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
          <p className="text-gray-500 capitalize">{user.type} Account</p>
          <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
            <MapPin className="w-4 h-4" />
            {user.address}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-emerald-50 overflow-hidden">
        <div className="p-4 border-b border-gray-100 font-bold text-gray-700">Account Settings</div>
        
        <div className="divide-y divide-gray-50">
          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors text-left">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-100 rounded-lg text-gray-600">
                <UserCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="font-medium text-gray-800">Personal Information</p>
                <p className="text-xs text-gray-500">Update name, phone, address</p>
              </div>
            </div>
            <div className="text-gray-400">→</div>
          </button>

          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors text-left">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-100 rounded-lg text-gray-600">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <p className="font-medium text-gray-800">Notifications</p>
                <p className="text-xs text-gray-500">Manage pickup alerts</p>
              </div>
            </div>
             <div className="text-gray-400">→</div>
          </button>

          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors text-left">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-100 rounded-lg text-gray-600">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <p className="font-medium text-gray-800">Privacy & Security</p>
                <p className="text-xs text-gray-500">Password, data sharing</p>
              </div>
            </div>
             <div className="text-gray-400">→</div>
          </button>
        </div>
      </div>
      
      <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 text-center">
          <p className="text-sm text-emerald-800">EcoCollect v1.0.0</p>
      </div>
    </div>
  );
};

export default Profile;