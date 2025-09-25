import React, { useState } from 'react';
import { Clock, Video, Activity, Heart, Check } from 'lucide-react';

const ServiceSelection = ({ data, onUpdate, onNext }) => {
  const [selectedService, setSelectedService] = useState(data.serviceType || '');
  const [reason, setReason] = useState(data.reason || '');

  const services = [
    {
      id: 'on-demand',
      title: 'On-Demand Nurse Visit',
      icon: Clock,
      price: '$125 per visit',
      duration: '60-90 minutes',
      description: 'Professional nursing care at your home for urgent or routine needs.',
      features: [
        'Comprehensive health assessment',
        'Vital signs monitoring',
        'Medication review',
        'Care plan recommendations',
        'Family education'
      ]
    },
    {
      id: 'telehealth',
      title: 'Telehealth Follow-up',
      icon: Video,
      price: '$65 per session',
      duration: '30-45 minutes',
      description: 'Remote consultation and monitoring via secure video call.',
      features: [
        'Video consultation',
        'Health monitoring review',
        'Medication adjustments',
        'Symptom assessment',
        'Care plan updates'
      ]
    },
    {
      id: 'screening',
      title: 'At-Home Health Screening',
      icon: Activity,
      price: '$85 per session',
      duration: '45-60 minutes',
      description: 'Comprehensive health screenings in the comfort of your home.',
      features: [
        'Blood pressure monitoring',
        'Glucose testing',
        'Cholesterol screening',
        'BMI assessment',
        'Health risk evaluation'
      ]
    },
    {
      id: 'coaching',
      title: 'Chronic Disease Coaching',
      icon: Heart,
      price: '$95 per session',
      duration: '60 minutes',
      description: 'Specialized guidance for managing chronic conditions.',
      features: [
        'Personalized care plans',
        'Disease-specific education',
        'Lifestyle modification guidance',
        'Medication management',
        'Family support training'
      ]
    }
  ];

  const handleServiceSelect = (serviceId) => {
    setSelectedService(serviceId);
  };

  const handleNext = () => {
    if (selectedService && reason.trim()) {
      const selectedServiceData = services.find(s => s.id === selectedService);
      onUpdate({
        serviceType: selectedServiceData.title,
        reason: reason.trim()
      });
      onNext();
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-text-primary mb-2">Select Your Service</h2>
        <p className="text-text-secondary">Choose the type of nursing care you need.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {services.map((service) => (
          <div
            key={service.id}
            className={`relative border-2 rounded-lg p-6 cursor-pointer transition-all duration-200 ${
              selectedService === service.id
                ? 'border-primary bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => handleServiceSelect(service.id)}
          >
            {selectedService === service.id && (
              <div className="absolute top-4 right-4 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                <Check className="h-4 w-4 text-white" />
              </div>
            )}
            
            <div className="flex items-center space-x-3 mb-4">
              <div className={`flex items-center justify-center w-12 h-12 rounded-lg ${
                selectedService === service.id ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600'
              }`}>
                <service.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-text-primary">{service.title}</h3>
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <span>{service.price}</span>
                  <span>•</span>
                  <span>{service.duration}</span>
                </div>
              </div>
            </div>
            
            <p className="text-sm text-text-secondary mb-4">{service.description}</p>
            
            <div className="space-y-2">
              {service.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Check className="h-3 w-3 text-green-500 flex-shrink-0" />
                  <span className="text-xs text-text-secondary">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {selectedService && (
        <div className="mb-6">
          <label className="block text-sm font-medium text-text-primary mb-2">
            Reason for Visit / Special Requests
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Please describe your health concerns, symptoms, or specific care needs..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            rows={4}
            required
          />
          <p className="text-xs text-text-secondary mt-1">
            This helps us assign the most suitable nurse for your needs.
          </p>
        </div>
      )}

      <div className="flex justify-end">
        <button
          onClick={handleNext}
          disabled={!selectedService || !reason.trim()}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue to Date & Time
        </button>
      </div>
    </div>
  );
};

export default ServiceSelection;