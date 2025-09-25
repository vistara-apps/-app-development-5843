import React from 'react';
import { Calendar, Heart, TrendingUp } from 'lucide-react';
import { useUser } from '../../context/UserContext';

const WelcomeSection = ({ onNavigate }) => {
  const { user, appointments } = useUser();
  
  const nextAppointment = appointments
    .filter(apt => apt.status === 'Scheduled')
    .sort((a, b) => new Date(a.date) - new Date(b.date))[0];

  return (
    <div className="bg-gradient-to-r from-primary to-blue-600 rounded-xl text-white p-6 md:p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div className="mb-6 md:mb-0">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">
            Welcome back, {user.name.split(' ')[0]}! 👋
          </h1>
          <p className="text-blue-100 text-lg">
            Your health journey continues with professional care at home.
          </p>
          
          {nextAppointment && (
            <div className="mt-4 flex items-center space-x-2 text-blue-100">
              <Calendar className="h-4 w-4" />
              <span className="text-sm">
                Next appointment: {nextAppointment.type} on {nextAppointment.date} at {nextAppointment.time}
              </span>
            </div>
          )}
        </div>
        
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
          <button
            onClick={() => onNavigate('booking')}
            className="bg-white text-primary px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200"
          >
            Book New Service
          </button>
          <button className="bg-blue-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-800 transition-colors duration-200">
            Emergency Contact
          </button>
        </div>
      </div>
      
      {/* Health Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
        <div className="bg-white/10 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Heart className="h-5 w-5 text-red-300" />
            <span className="text-sm font-medium">Total Care Hours</span>
          </div>
          <p className="text-2xl font-bold mt-1">24.5</p>
          <p className="text-xs text-blue-200">This month</p>
        </div>
        
        <div className="bg-white/10 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-green-300" />
            <span className="text-sm font-medium">Appointments</span>
          </div>
          <p className="text-2xl font-bold mt-1">{appointments.length}</p>
          <p className="text-xs text-blue-200">Upcoming</p>
        </div>
        
        <div className="bg-white/10 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-yellow-300" />
            <span className="text-sm font-medium">Health Score</span>
          </div>
          <p className="text-2xl font-bold mt-1">85%</p>
          <p className="text-xs text-blue-200">Improving</p>
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;