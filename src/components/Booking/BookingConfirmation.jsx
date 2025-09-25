import React from 'react';
import { CheckCircle, Calendar, Clock, User, MapPin, Phone, CreditCard } from 'lucide-react';
import { useUser } from '../../context/UserContext';

const BookingConfirmation = ({ data, onPrev, onComplete }) => {
  const { user, addAppointment } = useUser();

  const servicePrices = {
    'On-Demand Nurse Visit': 125,
    'Telehealth Follow-up': 65,
    'At-Home Health Screening': 85,
    'Chronic Disease Coaching': 95
  };

  const servicePrice = servicePrices[data.serviceType] || 0;
  const serviceFee = 5;
  const totalPrice = servicePrice + serviceFee;

  const handleConfirmBooking = () => {
    // Create new appointment
    const newAppointment = {
      type: data.serviceType,
      nurseName: data.nurse?.name || 'TBD',
      date: data.date,
      time: data.time,
      reason: data.reason
    };

    addAppointment(newAppointment);
    onComplete();
  };

  return (
    <div>
      <div className="text-center mb-8">
        <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mx-auto mb-4">
          <CheckCircle className="h-8 w-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">Confirm Your Booking</h2>
        <p className="text-text-secondary">Please review your appointment details before confirming.</p>
      </div>

      {/* Appointment Summary */}
      <div className="bg-gradient-to-r from-primary to-blue-600 rounded-lg text-white p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Appointment Summary</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Calendar className="h-5 w-5 text-blue-200" />
              <div>
                <p className="text-sm text-blue-100">Date & Time</p>
                <p className="font-medium">{data.date} at {data.time}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <User className="h-5 w-5 text-blue-200" />
              <div>
                <p className="text-sm text-blue-100">Assigned Nurse</p>
                <p className="font-medium">{data.nurse?.name || 'Auto-assigned'}</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-blue-200" />
              <div>
                <p className="text-sm text-blue-100">Service Type</p>
                <p className="font-medium">{data.serviceType}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-blue-200" />
              <div>
                <p className="text-sm text-blue-100">Contact</p>
                <p className="font-medium">{user.phone}</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-blue-400">
          <p className="text-sm text-blue-100 mb-1">Reason for Visit</p>
          <p className="text-white">{data.reason}</p>
        </div>
      </div>

      {/* Patient Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="card">
          <h4 className="font-semibold text-text-primary mb-4">Patient Information</h4>
          <div className="space-y-3">
            <div>
              <label className="text-sm text-text-secondary">Full Name</label>
              <p className="font-medium text-text-primary">{user.name}</p>
            </div>
            <div>
              <label className="text-sm text-text-secondary">Email</label>
              <p className="font-medium text-text-primary">{user.email}</p>
            </div>
            <div>
              <label className="text-sm text-text-secondary">Phone</label>
              <p className="font-medium text-text-primary">{user.phone}</p>
            </div>
            <div>
              <label className="text-sm text-text-secondary">Address</label>
              <p className="font-medium text-text-primary">{user.address}</p>
            </div>
          </div>
        </div>

        {/* Payment Summary */}
        <div className="card">
          <h4 className="font-semibold text-text-primary mb-4">Payment Summary</h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-text-secondary">{data.serviceType}</span>
              <span className="font-medium text-text-primary">${servicePrice}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Service Fee</span>
              <span className="font-medium text-text-primary">${serviceFee}</span>
            </div>
            <div className="border-t pt-3 flex justify-between">
              <span className="font-semibold text-text-primary">Total</span>
              <span className="font-bold text-primary text-lg">${totalPrice}</span>
            </div>
            
            <div className="mt-4 p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <CreditCard className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium text-green-800">
                  Covered by {user.subscriptionTier} Plan
                </span>
              </div>
              <p className="text-xs text-green-700 mt-1">
                No additional payment required
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Important Information */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
        <h4 className="font-medium text-yellow-800 mb-2">Before Your Appointment</h4>
        <ul className="text-sm text-yellow-700 space-y-1">
          <li>• You'll receive a confirmation email with additional details</li>
          <li>• The assigned nurse will contact you 30 minutes before arrival</li>
          <li>• Have your medical history and current medications ready</li>
          <li>• For telehealth visits, test your internet connection beforehand</li>
          <li>• Cancellations must be made at least 24 hours in advance</li>
        </ul>
      </div>

      {/* Navigation */}
      <div className="flex flex-col sm:flex-row justify-between space-y-3 sm:space-y-0 sm:space-x-4">
        <button
          onClick={onPrev}
          className="btn-outline"
        >
          Back to Nurse Selection
        </button>
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
          <button
            onClick={onComplete}
            className="btn-secondary"
          >
            Save as Draft
          </button>
          <button
            onClick={handleConfirmBooking}
            className="btn-primary"
          >
            Confirm Booking
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;