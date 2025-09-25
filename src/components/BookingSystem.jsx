import React, { useState } from "react"
import { Calendar, Clock, MapPin, User, ChevronRight, ChevronLeft } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "./ui/Card"
import { Button } from "./ui/Button"
import { Input } from "./ui/Input"
import { Select } from "./ui/Select"
import { Modal, ModalHeader, ModalTitle, ModalContent, ModalFooter } from "./ui/Modal"
import { serviceTypes, mockNurses, availableTimeSlots } from "../data/mockData"
import { formatDate } from "../lib/utils"

const BookingSystem = () => {
  const [step, setStep] = useState(1)
  const [selectedService, setSelectedService] = useState(null)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [selectedNurse, setSelectedNurse] = useState(null)
  const [address, setAddress] = useState('123 Main St, Anytown, ST 12345')
  const [reason, setReason] = useState('')
  const [showConfirmation, setShowConfirmation] = useState(false)

  // Generate next 14 days for date selection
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

  const handleServiceSelect = (service) => {
    setSelectedService(service)
    setStep(2)
  }

  const handleDateSelect = (date) => {
    setSelectedDate(date.toISOString().split('T')[0])
    setStep(3)
  }

  const handleTimeSelect = (time) => {
    setSelectedTime(time)
    setStep(4)
  }

  const handleNurseSelect = (nurse) => {
    setSelectedNurse(nurse)
    setStep(5)
  }

  const handleBooking = () => {
    setShowConfirmation(true)
  }

  const resetBooking = () => {
    setStep(1)
    setSelectedService(null)
    setSelectedDate('')
    setSelectedTime('')
    setSelectedNurse(null)
    setReason('')
    setShowConfirmation(false)
  }

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center space-x-2 mb-6">
      {[1, 2, 3, 4, 5].map((stepNumber) => (
        <div key={stepNumber} className="flex items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
            stepNumber <= step ? 'bg-primary text-white' : 'bg-border text-text-secondary'
          }`}>
            {stepNumber}
          </div>
          {stepNumber < 5 && (
            <div className={`w-8 h-0.5 ${stepNumber < step ? 'bg-primary' : 'bg-border'}`} />
          )}
        </div>
      ))}
    </div>
  )

  // Step 1: Service Selection
  if (step === 1) {
    return (
      <div className="space-y-6">
        {renderStepIndicator()}
        
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-text-primary mb-2">Choose Your Service</h2>
          <p className="text-text-secondary">Select the type of care you need</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {serviceTypes.map((service) => (
            <Card 
              key={service.id} 
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => handleServiceSelect(service)}
            >
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-lg font-semibold mb-2">{service.name}</h3>
                  <p className="text-text-secondary text-sm mb-4">{service.description}</p>
                  <div className="space-y-1 text-sm">
                    <p className="font-medium">{service.duration}</p>
                    <p className="text-primary font-semibold">{service.price}</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button className="w-full" onClick={() => handleServiceSelect(service)}>
                  Select {service.name}
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  // Step 2: Date Selection
  if (step === 2) {
    return (
      <div className="space-y-6">
        {renderStepIndicator()}
        
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-text-primary mb-2">Select Date</h2>
          <p className="text-text-secondary">Choose when you'd like your {selectedService.name.toLowerCase()}</p>
        </div>

        <Card className="max-w-4xl mx-auto">
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {availableDates.map((date, index) => {
                const isWeekend = date.getDay() === 0 || date.getDay() === 6
                return (
                  <Button
                    key={index}
                    variant="outline"
                    className="h-auto p-4 flex flex-col items-center space-y-1 hover:bg-primary hover:text-white"
                    onClick={() => handleDateSelect(date)}
                  >
                    <span className="text-sm font-medium">
                      {date.toLocaleDateString('en-US', { weekday: 'short' })}
                    </span>
                    <span className="text-lg font-bold">
                      {date.getDate()}
                    </span>
                    <span className="text-xs">
                      {date.toLocaleDateString('en-US', { month: 'short' })}
                    </span>
                    {isWeekend && (
                      <span className="text-xs text-accent">Weekend</span>
                    )}
                  </Button>
                )
              })}
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="ghost" onClick={() => setStep(1)}>
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </CardFooter>
        </Card>
      </div>
    )
  }

  // Step 3: Time Selection
  if (step === 3) {
    return (
      <div className="space-y-6">
        {renderStepIndicator()}
        
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-text-primary mb-2">Select Time</h2>
          <p className="text-text-secondary">
            Available times for {formatDate(new Date(selectedDate))}
          </p>
        </div>

        <Card className="max-w-4xl mx-auto">
          <CardContent className="p-6">
            <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3">
              {availableTimeSlots.map((time) => (
                <Button
                  key={time}
                  variant="outline"
                  className="h-12 hover:bg-primary hover:text-white"
                  onClick={() => handleTimeSelect(time)}
                >
                  {new Date(`2024-01-01T${time}`).toLocaleTimeString('en-US', { 
                    hour: 'numeric', 
                    minute: '2-digit',
                    hour12: true 
                  })}
                </Button>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="ghost" onClick={() => setStep(2)}>
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </CardFooter>
        </Card>
      </div>
    )
  }

  // Step 4: Nurse Selection
  if (step === 4) {
    return (
      <div className="space-y-6">
        {renderStepIndicator()}
        
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-text-primary mb-2">Choose Your Nurse</h2>
          <p className="text-text-secondary">Select from our qualified registered nurses</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockNurses.map((nurse) => (
            <Card 
              key={nurse.id} 
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => handleNurseSelect(nurse)}
            >
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                    {nurse.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h3 className="text-lg font-semibold mb-1">{nurse.name}</h3>
                  <p className="text-text-secondary text-sm mb-2">{nurse.credentials}</p>
                  <div className="flex items-center justify-center space-x-1 mb-3">
                    <span className="text-yellow-500">★</span>
                    <span className="text-sm font-medium">{nurse.rating}</span>
                    <span className="text-sm text-text-secondary">({nurse.experience})</span>
                  </div>
                  <div className="text-xs text-text-secondary">
                    {nurse.specialties.join(', ')}
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button className="w-full" onClick={() => handleNurseSelect(nurse)}>
                  Select {nurse.name.split(' ')[0]}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="flex justify-center">
          <Button variant="ghost" onClick={() => setStep(3)}>
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>
      </div>
    )
  }

  // Step 5: Details and Confirmation
  if (step === 5) {
    return (
      <div className="space-y-6">
        {renderStepIndicator()}
        
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-text-primary mb-2">Appointment Details</h2>
          <p className="text-text-secondary">Review and confirm your booking</p>
        </div>

        <div className="max-w-2xl mx-auto space-y-6">
          {/* Appointment Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Appointment Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-text-secondary">Service</p>
                  <p className="font-medium">{selectedService.name}</p>
                </div>
                <div>
                  <p className="text-sm text-text-secondary">Date & Time</p>
                  <p className="font-medium">
                    {formatDate(new Date(selectedDate))} at{' '}
                    {new Date(`2024-01-01T${selectedTime}`).toLocaleTimeString('en-US', { 
                      hour: 'numeric', 
                      minute: '2-digit',
                      hour12: true 
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-text-secondary">Nurse</p>
                  <p className="font-medium">{selectedNurse.name}, {selectedNurse.credentials}</p>
                </div>
                <div>
                  <p className="text-sm text-text-secondary">Duration</p>
                  <p className="font-medium">{selectedService.duration}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Address */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="w-5 h-5" />
                <span>Service Address</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Input 
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your address"
              />
              <p className="text-xs text-text-secondary mt-2">
                Make sure this address is accurate for your home visit
              </p>
            </CardContent>
          </Card>

          {/* Reason for Visit */}
          <Card>
            <CardHeader>
              <CardTitle>Reason for Visit</CardTitle>
            </CardHeader>
            <CardContent>
              <textarea
                className="w-full h-24 px-3 py-2 border border-input rounded-md text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="Please describe the reason for your visit (optional)"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex space-x-4">
            <Button variant="ghost" onClick={() => setStep(4)} className="flex-1">
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <Button onClick={handleBooking} className="flex-2">
              Confirm Booking
            </Button>
          </div>
        </div>

        {/* Confirmation Modal */}
        <Modal isOpen={showConfirmation} onClose={() => setShowConfirmation(false)}>
          <ModalHeader>
            <ModalTitle>Booking Confirmed!</ModalTitle>
          </ModalHeader>
          <ModalContent>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <p>Your appointment has been successfully booked.</p>
              <div className="bg-background p-4 rounded-md text-left">
                <p className="font-medium">{selectedService.name}</p>
                <p className="text-sm text-text-secondary">
                  {formatDate(new Date(selectedDate))} at{' '}
                  {new Date(`2024-01-01T${selectedTime}`).toLocaleTimeString('en-US', { 
                    hour: 'numeric', 
                    minute: '2-digit',
                    hour12: true 
                  })}
                </p>
                <p className="text-sm text-text-secondary">with {selectedNurse.name}</p>
              </div>
              <p className="text-sm text-text-secondary">
                You'll receive a confirmation email and SMS reminder 24 hours before your appointment.
              </p>
            </div>
          </ModalContent>
          <ModalFooter>
            <Button onClick={resetBooking} className="w-full">
              Book Another Visit
            </Button>
          </ModalFooter>
        </Modal>
      </div>
    )
  }
}

export default BookingSystem