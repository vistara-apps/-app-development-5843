import React from 'react';
import { Crown, CheckCircle, Calendar, Phone } from 'lucide-react';
import { useUser } from '../../context/UserContext';

const SubscriptionStatus = () => {
  const { user } = useUser();
  
  const subscriptionFeatures = {
    'Basic Monitoring': [
      'Monthly telehealth check-in',
      'Basic health screening',
      'Email support',
      '1 emergency consultation'
    ],
    'Chronic Care Plus': [
      'Bi-weekly telehealth visits',
      'Comprehensive health screenings',
      'Priority nurse assignments',
      '24/7 phone support',
      'Personalized care plans',
      'Medication management',
      'Family caregiver training'
    ],
    'On-Demand Visits': [
      'Pay-per-visit pricing',
      'Same-day availability',
      'Emergency response',
      'Basic health assessments'
    ]
  };

  const currentFeatures = subscriptionFeatures[user.subscriptionTier] || [];

  return (
    <div className="space-y-6">
      {/* Subscription Card */}
      <div className="card-elevated">
        <div className="flex items-center space-x-3 mb-4">
          <div className="flex items-center justify-center w-10 h-10 bg-yellow-100 rounded-full">
            <Crown className="h-5 w-5 text-yellow-600" />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">{user.subscriptionTier}</h3>
            <p className="text-sm text-text-secondary">Active subscription</p>
          </div>
        </div>
        
        <div className="space-y-3 mb-4">
          {currentFeatures.map((feature, index) => (
            <div key={index} className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
              <span className="text-sm text-text-secondary">{feature}</span>
            </div>
          ))}
        </div>
        
        <div className="pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-text-secondary">Next billing</span>
            <span className="text-sm font-medium text-text-primary">Feb 15, 2024</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">Amount</span>
            <span className="text-sm font-medium text-text-primary">$150.00</span>
          </div>
        </div>
        
        <button className="w-full mt-4 btn-outline">
          Manage Subscription
        </button>
      </div>

      {/* Emergency Contact */}
      <div className="card bg-red-50 border-red-200">
        <div className="flex items-center space-x-3 mb-3">
          <div className="flex items-center justify-center w-8 h-8 bg-red-600 rounded-full">
            <Phone className="h-4 w-4 text-white" />
          </div>
          <h3 className="font-semibold text-red-800">Emergency Contact</h3>
        </div>
        <p className="text-sm text-red-700 mb-4">
          For urgent medical needs, contact our 24/7 emergency line immediately.
        </p>
        <button className="w-full bg-red-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-red-700 transition-colors duration-200">
          Call Emergency Line
        </button>
        <p className="text-xs text-red-600 mt-2 text-center">
          (555) 911-CARE
        </p>
      </div>

      {/* Care Team */}
      <div className="card">
        <h3 className="font-semibold text-text-primary mb-4">Your Care Team</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-blue-800">EC</span>
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">Emily Chen, RN</p>
              <p className="text-xs text-text-secondary">Primary Nurse - Diabetes Specialist</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-green-800">MR</span>
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">Michael Rodriguez, RN</p>
              <p className="text-xs text-text-secondary">Care Coordinator</p>
            </div>
          </div>
        </div>
        <button className="w-full mt-4 text-sm text-primary hover:underline">
          View Full Care Team
        </button>
      </div>
    </div>
  );
};

export default SubscriptionStatus;