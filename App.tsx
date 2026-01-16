import React, { useState } from 'react';
import { User, PickupSchedule } from './types';
import { INITIAL_STATS } from './constants';
import Auth from './components/Auth';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import SchedulePickup from './components/SchedulePickup';
import ImpactTracker from './components/ImpactTracker';
import EducationHub from './components/EducationHub';
import Profile from './components/Profile';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState(INITIAL_STATS);
  const [upcomingPickup, setUpcomingPickup] = useState<PickupSchedule | undefined>(undefined);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('dashboard');
  };

  const handleSchedule = (pickup: PickupSchedule) => {
    setUpcomingPickup(pickup);
    setActiveTab('dashboard');
    // Simulate updating stats for demo purposes
    setStats(prev => ({
        ...prev,
        totalWasteCollected: prev.totalWasteCollected, 
    }));
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <Layout 
      activeTab={activeTab} 
      onTabChange={setActiveTab} 
      user={user}
      onLogout={handleLogout}
    >
      <div className="animate-fade-in">
        {activeTab === 'dashboard' && (
          <Dashboard 
            user={user} 
            stats={stats} 
            upcomingPickup={upcomingPickup}
            onScheduleClick={() => setActiveTab('schedule')}
          />
        )}
        {activeTab === 'schedule' && (
          <SchedulePickup onSchedule={handleSchedule} />
        )}
        {activeTab === 'impact' && (
          <ImpactTracker stats={stats} />
        )}
        {activeTab === 'education' && (
          <EducationHub />
        )}
        {activeTab === 'profile' && (
          <Profile user={user} />
        )}
      </div>
    </Layout>
  );
}

export default App;