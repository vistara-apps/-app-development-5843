import React, { useState } from "react"
import { Heart, Activity, Droplets, TrendingUp, Calendar, Clock } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "./ui/Card"
import { Button } from "./ui/Button"
import { Modal, ModalHeader, ModalTitle, ModalContent, ModalFooter } from "./ui/Modal"
import { mockHealthRecords, availableTimeSlots } from "../data/mockData"
import { formatDate } from "../lib/utils"

const HealthScreening = () => {
  const [selectedScreening, setSelectedScreening] = useState(null)
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [activeTab, setActiveTab] = useState('available')

  const screeningTypes = [
    {
      id: 'blood-pressure',
      name: 'Blood Pressure Monitoring',
      description: 'Complete cardiovascular health assessment',
      icon: Heart,
      duration: '30 minutes',
      price: '$95',
      includes: ['Blood pressure readings', 'Heart rate monitoring', 'Cardiovascular risk assessment', 'Lifestyle recommendations']
    },
    {
      id: 'diabetes',
      name: 'Diabetes Screening',
      description: 'Blood glucose and A1C testing',
      icon: Droplets,
      duration: '45 minutes',
      price: '$120',
      includes: ['Blood glucose test', 'A1C testing', 'Dietary consultation', 'Diabetes education']
    },
    {
      id: 'cholesterol',
      name: 'Cholesterol Panel',
      description: 'Complete lipid profile analysis',
      icon: Activity,
      duration: '30 minutes',
      price: '$110',
      includes: ['Total cholesterol', 'HDL/LDL levels', 'Triglycerides', 'Heart health counseling']
    },
    {
      id: 'wellness',
      name: 'Annual Wellness Check',
      description: 'Comprehensive health screening',
      icon: TrendingUp,
      duration: '60 minutes',
      price: '$180',
      includes: ['Vital signs', 'BMI assessment', 'Basic blood work', 'Health risk screening', 'Preventive care planning']
    }
  ]

  const getAvailableDates = () => {
    const dates = []
    const today = new Date()
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      dates.push(date)
    }
    return dates
  }

  const availableDates = getAvailableDates()

  const handleBookScreening = (screening) => {
    setSelectedScreening(screening)
    setShowBookingModal(true)
  }

  const confirmBooking = () => {
    setShowBookingModal(false)
    setSelectedScreening(null)
    setSelectedDate('')
    setSelectedTime('')
  }

  const upcomingScreenings = [
    {
      id: 1,
      type: 'Blood Pressure Monitoring',
      date: '2024-01-20',
      time: '10:00',
      nurseName: 'Jennifer Wilson, RN'
    }
  ]

  const pastScreenings = mockHealthRecords

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-text-primary mb-2">Health Screenings</h2>
        <p className="text-text-secondary">Proactive health monitoring and early detection</p>
      </div>

      {/* Health Metrics Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Heart className="w-8 h-8 mx-auto mb-2 text-red-500" />
            <p className="text-sm text-text-secondary">Blood Pressure</p>
            <p className="text-lg font-bold">120/80</p>
            <p className="text-xs text-accent">Normal</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Droplets className="w-8 h-8 mx-auto mb-2 text-blue-500" />
            <p className="text-sm text-text-secondary">Blood Sugar</p>
            <p className="text-lg font-bold">105</p>
            <p className="text-xs text-accent">Good</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Activity className="w-8 h-8 mx-auto mb-2 text-green-500" />
            <p className="text-sm text-text-secondary">Cholesterol</p>
            <p className="text-lg font-bold">185</p>
            <p className="text-xs text-accent">Optimal</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <TrendingUp className="w-8 h-8 mx-auto mb-2 text-purple-500" />
            <p className="text-sm text-text-secondary">Health Score</p>
            <p className="text-lg font-bold">92</p>
            <p className="text-xs text-accent">Excellent</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-background rounded-lg p-1">
        <Button
          variant={activeTab === 'available' ? 'primary' : 'ghost'}
          onClick={() => setActiveTab('available')}
          className="flex-1"
        >
          Available Screenings
        </Button>
        <Button
          variant={activeTab === 'upcoming' ? 'primary' : 'ghost'}
          onClick={() => setActiveTab('upcoming')}
          className="flex-1"
        >
          Upcoming
        </Button>
        <Button
          variant={activeTab === 'history' ? 'primary' : 'ghost'}
          onClick={() => setActiveTab('history')}
          className="flex-1"
        >
          History
        </Button>
      </div>

      {/* Content based on active tab */}
      {activeTab === 'available' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {screeningTypes.map((screening) => (
            <Card key={screening.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <screening.icon className="w-6 h-6 text-primary" />
                  <span>{screening.name}</span>
                </CardTitle>
                <CardDescription>{screening.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Duration:</span>
                    <span className="font-medium">{screening.duration}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Price:</span>
                    <span className="font-medium text-primary">{screening.price}</span>
                  </div>
                  <div className="pt-2">
                    <p className="text-sm font-medium mb-2">Includes:</p>
                    <ul className="text-xs text-text-secondary space-y-1">
                      {screening.includes.map((item, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <span className="w-1 h-1 bg-accent rounded-full"></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full" 
                  onClick={() => handleBookScreening(screening)}
                >
                  Book Screening
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'upcoming' && (
        <div className="space-y-4">
          {upcomingScreenings.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Calendar className="w-12 h-12 mx-auto mb-4 text-text-secondary" />
                <p className="text-text-secondary mb-4">No upcoming screenings scheduled</p>
                <Button onClick={() => setActiveTab('available')}>
                  Browse Available Screenings
                </Button>
              </CardContent>
            </Card>
          ) : (
            upcomingScreenings.map((screening) => (
              <Card key={screening.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                        <Heart className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-medium">{screening.type}</p>
                        <p className="text-sm text-text-secondary">with {screening.nurseName}</p>
                        <p className="text-sm text-text-secondary">
                          {formatDate(new Date(screening.date))} at {screening.time}
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        Reschedule
                      </Button>
                      <Button variant="outline" size="sm">
                        Cancel
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="space-y-4">
          {pastScreenings.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Clock className="w-12 h-12 mx-auto mb-4 text-text-secondary" />
                <p className="text-text-secondary">No past screenings</p>
              </CardContent>
            </Card>
          ) : (
            pastScreenings.map((record) => (
              <Card key={record.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                        <Activity className="w-6 h-6 text-white" />
                      </div>
                      <div className="space-y-2">
                        <p className="font-medium">{record.type}</p>
                        <p className="text-sm text-text-secondary">
                          {formatDate(new Date(record.date))} • {record.nurseName}
                        </p>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          {Object.entries(record.results).map(([key, value]) => (
                            <div key={key}>
                              <span className="text-text-secondary capitalize">
                                {key.replace(/([A-Z])/g, ' $1')}: 
                              </span>
                              <span className="font-medium ml-1">{value}</span>
                            </div>
                          ))}
                        </div>
                        <p className="text-sm text-text-secondary bg-background p-2 rounded">
                          {record.notes}
                        </p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Booking Modal */}
      <Modal isOpen={showBookingModal} onClose={() => setShowBookingModal(false)} className="max-w-2xl">
        <ModalHeader>
          <ModalTitle>Book {selectedScreening?.name}</ModalTitle>
        </ModalHeader>
        <ModalContent>
          <div className="space-y-6">
            {/* Screening Details */}
            {selectedScreening && (
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <selectedScreening.icon className="w-8 h-8 text-primary" />
                    <div>
                      <p className="font-medium">{selectedScreening.name}</p>
                      <p className="text-sm text-text-secondary">{selectedScreening.description}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-text-secondary">Duration: </span>
                      <span className="font-medium">{selectedScreening.duration}</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Price: </span>
                      <span className="font-medium text-primary">{selectedScreening.price}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Date Selection */}
            <div>
              <h3 className="font-medium mb-3">Select Date</h3>
              <div className="grid grid-cols-4 gap-2">
                {availableDates.slice(0, 8).map((date, index) => (
                  <Button
                    key={index}
                    variant={selectedDate === date.toISOString().split('T')[0] ? 'primary' : 'outline'}
                    size="sm"
                    className="h-auto p-2 flex flex-col"
                    onClick={() => setSelectedDate(date.toISOString().split('T')[0])}
                  >
                    <span className="text-xs">{date.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                    <span className="font-bold">{date.getDate()}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Time Selection */}
            {selectedDate && (
              <div>
                <h3 className="font-medium mb-3">Select Time</h3>
                <div className="grid grid-cols-4 gap-2">
                  {availableTimeSlots.slice(0, 8).map((time) => (
                    <Button
                      key={time}
                      variant={selectedTime === time ? 'primary' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedTime(time)}
                    >
                      {new Date(`2024-01-01T${time}`).toLocaleTimeString('en-US', { 
                        hour: 'numeric', 
                        minute: '2-digit',
                        hour12: true 
                      })}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Preparation Instructions */}
            {selectedTime && selectedScreening && (
              <Card className="bg-background">
                <CardContent className="p-4">
                  <h4 className="font-medium mb-2">Preparation Instructions</h4>
                  <div className="text-sm text-text-secondary space-y-1">
                    {selectedScreening.id === 'diabetes' && (
                      <p>• Fast for 8-12 hours before the test (water is allowed)</p>
                    )}
                    {selectedScreening.id === 'cholesterol' && (
                      <p>• Fast for 9-12 hours before the test</p>
                    )}
                    <p>• Wear comfortable, loose-fitting clothing</p>
                    <p>• Bring a list of current medications</p>
                    <p>• Stay hydrated before your appointment</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </ModalContent>
        <ModalFooter>
          <Button variant="ghost" onClick={() => setShowBookingModal(false)}>
            Cancel
          </Button>
          <Button 
            onClick={confirmBooking}
            disabled={!selectedDate || !selectedTime}
          >
            Confirm Booking
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  )
}

export default HealthScreening