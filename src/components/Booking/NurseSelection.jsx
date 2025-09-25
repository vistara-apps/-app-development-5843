import React, { useState } from 'react';
import { User, Star, Award, MapPin, Clock } from 'lucide-react';

const NurseSelection = ({ data, onUpdate, onNext, onPrev }) => {
  const [selectedNurse, setSelectedNurse] = useState(data.nurse || null);

  const nurses = [
    {
      id: 'nurse-1',
      name: 'Emily Chen, RN',
      specialties: ['Diabetes Management', 'Chronic Care', 'Telehealth'],
      rating: 4.9,
      reviews: 127,
      experience: '8 years',
      bio: 'Specialized in diabetes care and chronic disease management. Fluent in English and Mandarin.',
      distance: '2.3 miles',
      nextAvailable: 'Today at 2:00 PM',
      image: '/api/placeholder/64/64'
    },
    {
      id: 'nurse-2',
      name: 'Michael Rodriguez, RN',
      specialties: ['Cardiovascular Care', 'Health Screenings', 'Senior Care'],
      rating: 4.8,
      reviews: 93,
      experience: '12 years',
      bio: 'Extensive experience in cardiovascular nursing and preventive care. Certified in advanced cardiac life support.',
      distance: '3.1 miles',
      nextAvailable: 'Tomorrow at 10:00 AM',
      image: '/api/placeholder/64/64'
    },
    {
      id: 'nurse-3',
      name: 'Sarah Williams, RN',
      specialties: ['Wound Care', 'Post-Surgical Care', 'Pain Management'],
      rating: 4.9,
      reviews: 156,
      experience: '15 years',
      bio: 'Board-certified wound care specialist with expertise in post-operative nursing and pain management.',
      distance: '4.2 miles',
      nextAvailable: 'Today at 4:00 PM',
      image: '/api/placeholder/64/64'
    }
  ];

  const handleNurseSelect = (nurse) => {
    setSelectedNurse(nurse);
  };

  const handleNext = () => {
    if (selectedNurse) {
      onUpdate({ nurse: selectedNurse });
      onNext();
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-text-primary mb-2">Select Your Nurse</h2>
        <p className="text-text-secondary">Choose from our qualified registered nurses in your area.</p>
      </div>

      {/* Appointment Summary */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <h4 className="font-medium text-blue-800 mb-2">Appointment Details</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-blue-700">
          <div>
            <span className="font-medium">Service:</span> {data.serviceType}
          </div>
          <div>
            <span className="font-medium">Date:</span> {data.date}
          </div>
          <div>
            <span className="font-medium">Time:</span> {data.time}
          </div>
        </div>
      </div>

      {/* Nurse Selection */}
      <div className="space-y-4 mb-6">
        {nurses.map((nurse) => {
          const isSelected = selectedNurse?.id === nurse.id;
          
          return (
            <div
              key={nurse.id}
              className={`border-2 rounded-lg p-6 cursor-pointer transition-all duration-200 ${
                isSelected
                  ? 'border-primary bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleNurseSelect(nurse)}
            >
              <div className="flex items-start space-x-4">
                {/* Nurse Avatar */}
                <div className="flex items-center justify-center w-16 h-16 bg-gray-200 rounded-full">
                  <User className="h-8 w-8 text-gray-500" />
                </div>
                
                {/* Nurse Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary">{nurse.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-text-secondary">
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span>{nurse.rating} ({nurse.reviews} reviews)</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Award className="h-4 w-4" />
                          <span>{nurse.experience} experience</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="flex items-center space-x-1 text-sm text-text-secondary mb-1">
                        <MapPin className="h-4 w-4" />
                        <span>{nurse.distance} away</span>
                      </div>
                      <div className="flex items-center space-x-1 text-sm text-accent">
                        <Clock className="h-4 w-4" />
                        <span>{nurse.nextAvailable}</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-sm text-text-secondary mb-3">{nurse.bio}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {nurse.specialties.map((specialty, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              {isSelected && (
                <div className="mt-4 pt-4 border-t border-blue-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-blue-800">Selected for your appointment</span>
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Auto-Assignment Option */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
        <h4 className="font-medium text-text-primary mb-2">Can't decide?</h4>
        <p className="text-sm text-text-secondary mb-3">
          Our system can automatically assign the best available nurse based on your needs, location, and appointment time.
        </p>
        <button
          onClick={() => handleNurseSelect({ id: 'auto', name: 'Auto-assign best match' })}
          className={`btn-outline ${selectedNurse?.id === 'auto' ? 'bg-primary text-white border-primary' : ''}`}
        >
          Auto-assign Nurse
        </button>
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={onPrev}
          className="btn-outline"
        >
          Back to Date & Time
        </button>
        <button
          onClick={handleNext}
          disabled={!selectedNurse}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue to Confirmation
        </button>
      </div>
    </div>
  );
};

export default NurseSelection;