import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    id: 'user-1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1 (555) 123-4567',
    address: '123 Oak Street, Springfield, IL 62701',
    subscriptionTier: 'Chronic Care Plus',
    isAuthenticated: true
  });

  const [appointments, setAppointments] = useState([
    {
      id: 'apt-1',
      type: 'Telehealth Follow-up',
      nurseName: 'Emily Chen, RN',
      date: '2024-01-15',
      time: '2:00 PM',
      status: 'Scheduled',
      reason: 'Diabetes management check-in'
    },
    {
      id: 'apt-2',
      type: 'On-Demand Visit',
      nurseName: 'Michael Rodriguez, RN',
      date: '2024-01-18',
      time: '10:30 AM',
      status: 'Scheduled',
      reason: 'Blood pressure monitoring'
    }
  ]);

  const [healthRecords, setHealthRecords] = useState([
    {
      id: 'record-1',
      date: '2024-01-08',
      type: 'Vital Signs',
      notes: 'Blood pressure: 125/82, Glucose: 140 mg/dL',
      nurseName: 'Emily Chen, RN'
    },
    {
      id: 'record-2',
      date: '2024-01-01',
      type: 'Health Screening',
      notes: 'Annual wellness check completed. Cholesterol levels normal.',
      nurseName: 'Dr. Amanda Smith, NP'
    }
  ]);

  const addAppointment = (appointment) => {
    const newAppointment = {
      ...appointment,
      id: `apt-${Date.now()}`,
      status: 'Scheduled'
    };
    setAppointments(prev => [...prev, newAppointment]);
  };

  const value = {
    user,
    setUser,
    appointments,
    setAppointments,
    addAppointment,
    healthRecords,
    setHealthRecords
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};