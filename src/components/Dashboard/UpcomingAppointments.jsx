import React from 'react';
import { Calendar, Clock, User, Phone, Video, MapPin } from 'lucide-react';
import { useUser } from '../../context/UserContext';

const UpcomingAppointments = () => {
  const { appointments } = useUser();
  
  const upcomingAppointments = appointments
    .filter(apt => apt.status === 'Scheduled')
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  const getServiceIcon = (type) => {
    switch (type) {
      case 'Telehealth Follow-up':
        return Video;
      case 'On-Demand Visit':
        return MapPin;
      default:
        return Calendar;
    }
  };

  const getServiceColor = (type) => {
    switch (type) {
      case 'Telehealth Follow-up':
        return 'bg-blue-50 text-blue-600';
      case 'On-Demand Visit':
        return 'bg-green-50 text-green-600';
      default:
        return 'bg-gray-50 text-gray-600';
    }
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-text-primary">Upcoming Appointments</h2>
        <span className="text-sm text-text-secondary">{upcomingAppointments.length} scheduled</span>
      </div>
      
      {upcomingAppointments.length === 0 ? (
        <div className="text-center py-8">
          <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <p className="text-text-secondary">No upcoming appointments</p>
          <p className="text-sm text-text-secondary mt-2">Book a service to get started</p>
        </div>
      ) : (
        <div className="space-y-4">
          {upcomingAppointments.map((appointment) => {
            const ServiceIcon = getServiceIcon(appointment.type);
            return (
              <div key={appointment.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${getServiceColor(appointment.type)}`}>
                      <ServiceIcon className="h-5 w-5" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-medium text-text-primary">{appointment.type}</h3>
                      <p className="text-sm text-text-secondary mb-2">{appointment.reason}</p>
                      
                      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-1 sm:space-y-0 text-sm text-text-secondary">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{appointment.date}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{appointment.time}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>{appointment.nurseName}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col space-y-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {appointment.status}
                    </span>
                    {appointment.type === 'Telehealth Follow-up' && (
                      <button className="text-xs text-primary hover:underline">
                        Join Call
                      </button>
                    )}
                  </div>
                </div>
                
                <div className="mt-4 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                  <button className="flex items-center justify-center space-x-1 px-3 py-2 text-sm bg-primary text-white rounded-md hover:bg-blue-600 transition-colors duration-200">
                    <Phone className="h-4 w-4" />
                    <span>Contact Nurse</span>
                  </button>
                  <button className="flex items-center justify-center space-x-1 px-3 py-2 text-sm border border-gray-300 text-text-primary rounded-md hover:bg-gray-50 transition-colors duration-200">
                    <Calendar className="h-4 w-4" />
                    <span>Reschedule</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default UpcomingAppointments;