// Mock data for development
export const mockAppointments = [
  {
    id: 1,
    type: 'On-Demand Visit',
    nurseName: 'Sarah Martinez, RN',
    date: '2024-01-15',
    time: '14:00',
    status: 'Scheduled',
    reason: 'Blood pressure monitoring',
    address: '123 Main St, Anytown, ST 12345'
  },
  {
    id: 2,
    type: 'Telehealth',
    nurseName: 'Michael Chen, RN',
    date: '2024-01-18',
    time: '10:30',
    status: 'Scheduled',
    reason: 'Diabetes follow-up',
    address: 'Video call'
  },
  {
    id: 3,
    type: 'Health Screening',
    nurseName: 'Jennifer Wilson, RN',
    date: '2024-01-12',
    time: '09:00',
    status: 'Completed',
    reason: 'Annual wellness check',
    address: '123 Main St, Anytown, ST 12345'
  }
]

export const mockNurses = [
  {
    id: 1,
    name: 'Sarah Martinez',
    credentials: 'RN, BSN',
    specialties: ['Chronic Disease Management', 'Preventive Care'],
    rating: 4.9,
    experience: '8 years',
    availability: ['2024-01-15', '2024-01-16', '2024-01-17']
  },
  {
    id: 2,
    name: 'Michael Chen',
    credentials: 'RN, MSN',
    specialties: ['Diabetes Care', 'Telehealth'],
    rating: 4.8,
    experience: '12 years',
    availability: ['2024-01-15', '2024-01-18', '2024-01-19']
  },
  {
    id: 3,
    name: 'Jennifer Wilson',
    credentials: 'RN, CDE',
    specialties: ['Health Screenings', 'Wellness Coaching'],
    rating: 4.9,
    experience: '10 years',
    availability: ['2024-01-16', '2024-01-17', '2024-01-20']
  }
]

export const mockHealthRecords = [
  {
    id: 1,
    date: '2024-01-12',
    type: 'Vital Signs',
    results: {
      bloodPressure: '120/80',
      heartRate: '72 bpm',
      temperature: '98.6°F',
      weight: '165 lbs'
    },
    notes: 'All vitals within normal range. Continue current medication regimen.',
    nurseName: 'Jennifer Wilson, RN'
  },
  {
    id: 2,
    date: '2024-01-08',
    type: 'Blood Sugar',
    results: {
      glucose: '105 mg/dL',
      a1c: '6.2%'
    },
    notes: 'Blood sugar well controlled. Excellent diabetes management.',
    nurseName: 'Michael Chen, RN'
  }
]

export const availableTimeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00'
]

export const serviceTypes = [
  {
    id: 'on-demand',
    name: 'On-Demand Visit',
    description: 'Schedule urgent or routine nursing visits at your home',
    icon: '🏠',
    duration: '45-60 minutes',
    price: 'Starting at $125'
  },
  {
    id: 'telehealth',
    name: 'Telehealth Follow-up',
    description: 'Remote check-ins with a nurse via video call',
    icon: '💻',
    duration: '30 minutes',
    price: 'Starting at $75'
  },
  {
    id: 'screening',
    name: 'Health Screening',
    description: 'At-home screenings for blood pressure, glucose, cholesterol',
    icon: '🩺',
    duration: '30-45 minutes',
    price: 'Starting at $95'
  },
  {
    id: 'coaching',
    name: 'Chronic Disease Coaching',
    description: 'Specialized guidance for managing chronic conditions',
    icon: '❤️',
    duration: '60 minutes',
    price: 'Starting at $150'
  }
]

export const subscriptionPlans = [
  {
    id: 'basic',
    name: 'Basic Monitoring',
    price: 75,
    period: 'month',
    features: [
      '2 telehealth calls per month',
      'Basic health tracking',
      'Email support',
      '24/7 nurse hotline'
    ]
  },
  {
    id: 'chronic-care',
    name: 'Chronic Care Plus',
    price: 150,
    period: 'month',
    features: [
      '4 telehealth calls per month',
      '1 home visit per month',
      'Chronic disease coaching',
      'Personalized care plan',
      'Priority scheduling',
      '24/7 nurse hotline'
    ]
  },
  {
    id: 'on-demand',
    name: 'On-Demand Visits',
    price: 0,
    period: 'Pay per visit',
    features: [
      'Schedule visits as needed',
      'Same-day availability',
      'All service types available',
      'Flexible scheduling'
    ]
  }
]