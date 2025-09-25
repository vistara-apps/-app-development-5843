import React from 'react';
import WelcomeSection from './WelcomeSection';
import QuickActions from './QuickActions';
import UpcomingAppointments from './UpcomingAppointments';
import HealthOverview from './HealthOverview';
import SubscriptionStatus from './SubscriptionStatus';

const Dashboard = ({ onNavigate }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <WelcomeSection onNavigate={onNavigate} />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <QuickActions onNavigate={onNavigate} />
          <UpcomingAppointments />
          <HealthOverview />
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          <SubscriptionStatus />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;