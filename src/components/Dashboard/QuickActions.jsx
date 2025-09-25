import React from 'react';
import { 
  Calendar, 
  Video, 
  Activity, 
  Heart, 
  Clock, 
  FileText 
} from 'lucide-react';

const QuickActions = ({ onNavigate }) => {
  const actions = [
    {
      icon: Clock,
      title: 'On-Demand Visit',
      description: 'Schedule urgent or routine nursing care',
      color: 'bg-red-50 text-red-600',
      action: () => onNavigate('booking')
    },
    {
      icon: Video,
      title: 'Telehealth Call',
      description: 'Remote consultation and monitoring',
      color: 'bg-blue-50 text-blue-600',
      action: () => onNavigate('booking')
    },
    {
      icon: Activity,
      title: 'Health Screening',
      description: 'At-home vital signs and tests',
      color: 'bg-green-50 text-green-600',
      action: () => onNavigate('booking')
    },
    {
      icon: Heart,
      title: 'Chronic Care Coaching',
      description: 'Specialized disease management',
      color: 'bg-purple-50 text-purple-600',
      action: () => onNavigate('booking')
    }
  ];

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-text-primary">Quick Actions</h2>
        <span className="text-sm text-text-secondary">Choose your care type</span>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {actions.map((action, index) => (
          <button
            key={index}
            onClick={action.action}
            className="flex items-start space-x-4 p-4 rounded-lg border-2 border-gray-100 hover:border-primary hover:shadow-md transition-all duration-200 text-left"
          >
            <div className={`flex items-center justify-center w-12 h-12 rounded-lg ${action.color}`}>
              <action.icon className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-text-primary mb-1">{action.title}</h3>
              <p className="text-sm text-text-secondary">{action.description}</p>
            </div>
          </button>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-accent/10 rounded-lg">
        <div className="flex items-center space-x-2">
          <FileText className="h-5 w-5 text-accent" />
          <span className="font-medium text-text-primary">Need help choosing?</span>
        </div>
        <p className="text-sm text-text-secondary mt-2">
          Our care coordinators can help you select the right service for your needs. 
          Call (555) 123-CARE for guidance.
        </p>
      </div>
    </div>
  );
};

export default QuickActions;