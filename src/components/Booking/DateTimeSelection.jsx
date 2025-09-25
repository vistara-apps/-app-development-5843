import React, { useState } from 'react';
import { Calendar, Clock, AlertCircle } from 'lucide-react';

const DateTimeSelection = ({ data, onUpdate, onNext, onPrev }) => {
  const [selectedDate, setSelectedDate] = useState(data.date || '');
  const [selectedTime, setSelectedTime] = useState(data.time || '');

  // Generate next 14 days
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date);
    }
    
    return dates;
  };

  const availableDates = generateDates();

  const timeSlots = [
    '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
  ];

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatDateValue = (date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  const handleNext = () => {
    if (selectedDate && selectedTime) {
      onUpdate({
        date: selectedDate,
        time: selectedTime
      });
      onNext();
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-text-primary mb-2">Choose Date & Time</h2>
        <p className="text-text-secondary">Select your preferred appointment date and time.</p>
      </div>

      {/* Service Type Reminder */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-center space-x-2">
          <AlertCircle className="h-5 w-5 text-blue-600" />
          <span className="font-medium text-blue-800">Selected Service: {data.serviceType}</span>
        </div>
        <p className="text-sm text-blue-700 mt-1">{data.reason}</p>
      </div>

      {/* Date Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-text-primary mb-3">
          <Calendar className="inline h-4 w-4 mr-1" />
          Select Date
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
          {availableDates.map((date) => {
            const dateValue = formatDateValue(date);
            const isSelected = selectedDate === dateValue;
            
            return (
              <button
                key={dateValue}
                onClick={() => setSelectedDate(dateValue)}
                className={`p-3 rounded-lg border-2 text-center transition-all duration-200 ${
                  isSelected
                    ? 'border-primary bg-primary text-white'
                    : 'border-gray-200 hover:border-gray-300 text-text-primary'
                }`}
              >
                <div className="text-sm font-medium">{formatDate(date)}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Time Selection */}
      {selectedDate && (
        <div className="mb-6">
          <label className="block text-sm font-medium text-text-primary mb-3">
            <Clock className="inline h-4 w-4 mr-1" />
            Select Time
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
            {timeSlots.map((time) => {
              const isSelected = selectedTime === time;
              
              return (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`p-3 rounded-lg border-2 text-center transition-all duration-200 ${
                    isSelected
                      ? 'border-primary bg-primary text-white'
                      : 'border-gray-200 hover:border-gray-300 text-text-primary'
                  }`}
                >
                  <div className="text-sm font-medium">{time}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Important Notes */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
        <h4 className="font-medium text-yellow-800 mb-2">Important Information</h4>
        <ul className="text-sm text-yellow-700 space-y-1">
          <li>• Please be available 15 minutes before your appointment time</li>
          <li>• For telehealth visits, ensure you have a stable internet connection</li>
          <li>• Cancellations must be made at least 24 hours in advance</li>
          <li>• Emergency services are available 24/7 by calling (555) 911-CARE</li>
        </ul>
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={onPrev}
          className="btn-outline"
        >
          Back to Service
        </button>
        <button
          onClick={handleNext}
          disabled={!selectedDate || !selectedTime}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue to Nurse Selection
        </button>
      </div>
    </div>
  );
};

export default DateTimeSelection;