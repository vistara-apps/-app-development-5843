import React, { useState } from "react"
import { Video, Calendar, Clock, Phone, Monitor, Wifi, User } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "./ui/Card"
import { Button } from "./ui/Button"
import { Modal, ModalHeader, ModalTitle, ModalContent, ModalFooter } from "./ui/Modal"
import { mockAppointments, mockNurses, availableTimeSlots } from "../data/mockData"
import { formatDate } from "../lib/utils"

const TelehealthSystem = () => {
  const [activeTab, setActiveTab] = useState('upcoming')
  const [showVideoModal, setShowVideoModal] = useState(false)
  const [selectedAppointment, setSelectedAppointment] = useState(null)
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [selectedNurse, setSelectedNurse] = useState(null)

  const telehealthAppointments = mockAppointments.filter(apt => apt.type === 'Telehealth')
  const upcomingTelehealth = telehealthAppointments.filter(apt => apt.status === 'Scheduled')
  const pastTelehealth = telehealthAppointments.filter(apt => apt.status === 'Completed')

  const startVideoCall = (appointment) => {
    setSelectedAppointment(appointment)
    setShowVideoModal(true)
  }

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

  const handleBooking = () => {
    setShowBookingModal(false)
    // Reset form
    setSelectedDate('')
    setSelectedTime('')
    setSelectedNurse(null)
  }

  const VideoCallInterface = ({ appointment, onClose }) => (
    <Modal isOpen={true} onClose={onClose} className="max-w-4xl">
      <ModalContent className="p-0">
        <div className="bg-gray-900 rounded-lg overflow-hidden">
          {/* Video Call Header */}
          <div className="bg-gray-800 p-4 flex items-center justify-between text-white">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                <User className="w-6 h-6" />
              </div>
              <div>
                <p className="font-medium">{appointment.nurseName}</p>
                <p className="text-sm text-gray-300">Connected</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1 text-green-400">
                <Wifi className="w-4 h-4" />
                <span className="text-sm">Strong</span>
              </div>
              <div className="text-sm">32:15</div>
            </div>
          </div>

          {/* Video Area */}
          <div className="relative bg-gray-700 h-96 flex items-center justify-center">
            {/* Nurse Video (main) */}
            <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <div className="text-center text-white">
                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-12 h-12" />
                </div>
                <p className="text-lg font-medium">{appointment.nurseName}</p>
                <p className="text-sm opacity-80">Video Call Active</p>
              </div>
            </div>

            {/* Patient Video (picture-in-picture) */}
            <div className="absolute bottom-4 right-4 w-32 h-24 bg-gray-600 rounded-lg flex items-center justify-center border-2 border-white">
              <div className="text-center text-white">
                <User className="w-8 h-8 mx-auto mb-1" />
                <p className="text-xs">You</p>
              </div>
            </div>

            {/* Connection indicator */}
            <div className="absolute top-4 left-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
              🟢 Connected
            </div>
          </div>

          {/* Video Call Controls */}
          <div className="bg-gray-800 p-4">
            <div className="flex items-center justify-center space-x-4">
              <Button variant="ghost" size="icon" className="bg-gray-700 hover:bg-gray-600 text-white">
                <Video className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="bg-gray-700 hover:bg-gray-600 text-white">
                <Phone className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="bg-gray-700 hover:bg-gray-600 text-white">
                <Monitor className="w-5 h-5" />
              </Button>
              <Button 
                variant="destructive" 
                size="icon"
                onClick={onClose}
                className="bg-red-600 hover:bg-red-700"
              >
                <Phone className="w-5 h-5 rotate-135" />
              </Button>
            </div>
            <p className="text-center text-gray-400 text-sm mt-2">
              Click the red button to end the call
            </p>
          </div>
        </div>
      </ModalContent>
    </Modal>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-text-primary mb-2">Telehealth Follow-ups</h2>
        <p className="text-text-secondary">Remote consultations and health monitoring</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-r from-primary to-accent text-white">
          <CardContent className="p-6 text-center">
            <Video className="w-8 h-8 mx-auto mb-2" />
            <p className="font-medium">Schedule Video Call</p>
            <p className="text-sm opacity-80 mb-4">Book a new telehealth appointment</p>
            <Button 
              variant="outline" 
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              onClick={() => setShowBookingModal(true)}
            >
              Schedule Now
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Clock className="w-8 h-8 mx-auto mb-2 text-accent" />
            <p className="font-medium">Next Appointment</p>
            {upcomingTelehealth.length > 0 ? (
              <div className="text-sm text-text-secondary">
                <p>{formatDate(new Date(upcomingTelehealth[0].date))}</p>
                <p>{upcomingTelehealth[0].time}</p>
              </div>
            ) : (
              <p className="text-sm text-text-secondary">No upcoming calls</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Calendar className="w-8 h-8 mx-auto mb-2 text-secondary" />
            <p className="font-medium">This Month</p>
            <p className="text-2xl font-bold text-primary">{telehealthAppointments.length}</p>
            <p className="text-sm text-text-secondary">Total calls</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-background rounded-lg p-1">
        <Button
          variant={activeTab === 'upcoming' ? 'primary' : 'ghost'}
          onClick={() => setActiveTab('upcoming')}
          className="flex-1"
        >
          Upcoming Calls
        </Button>
        <Button
          variant={activeTab === 'past' ? 'primary' : 'ghost'}
          onClick={() => setActiveTab('past')}
          className="flex-1"
        >
          Call History
        </Button>
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {activeTab === 'upcoming' && (
          <>
            {upcomingTelehealth.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Video className="w-12 h-12 mx-auto mb-4 text-text-secondary" />
                  <p className="text-text-secondary mb-4">No upcoming telehealth appointments</p>
                  <Button onClick={() => setShowBookingModal(true)}>
                    Schedule Video Call
                  </Button>
                </CardContent>
              </Card>
            ) : (
              upcomingTelehealth.map((appointment) => (
                <Card key={appointment.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                          <Video className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-medium">{appointment.nurseName}</p>
                          <p className="text-sm text-text-secondary">{appointment.reason}</p>
                          <p className="text-sm text-text-secondary">
                            {formatDate(new Date(appointment.date))} at {appointment.time}
                          </p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          Reschedule
                        </Button>
                        <Button 
                          size="sm"
                          onClick={() => startVideoCall(appointment)}
                        >
                          Join Call
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </>
        )}

        {activeTab === 'past' && (
          <>
            {pastTelehealth.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Clock className="w-12 h-12 mx-auto mb-4 text-text-secondary" />
                  <p className="text-text-secondary">No past telehealth appointments</p>
                </CardContent>
              </Card>
            ) : (
              pastTelehealth.map((appointment) => (
                <Card key={appointment.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                          <Video className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-medium">{appointment.nurseName}</p>
                          <p className="text-sm text-text-secondary">{appointment.reason}</p>
                          <p className="text-sm text-text-secondary">
                            {formatDate(new Date(appointment.date))} at {appointment.time}
                          </p>
                          <p className="text-xs text-accent">Completed</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          View Notes
                        </Button>
                        <Button variant="outline" size="sm">
                          Book Follow-up
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </>
        )}
      </div>

      {/* Video Call Modal */}
      {showVideoModal && selectedAppointment && (
        <VideoCallInterface 
          appointment={selectedAppointment}
          onClose={() => setShowVideoModal(false)}
        />
      )}

      {/* Booking Modal */}
      <Modal isOpen={showBookingModal} onClose={() => setShowBookingModal(false)} className="max-w-2xl">
        <ModalHeader>
          <ModalTitle>Schedule Telehealth Call</ModalTitle>
        </ModalHeader>
        <ModalContent>
          <div className="space-y-6">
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

            {/* Nurse Selection */}
            {selectedTime && (
              <div>
                <h3 className="font-medium mb-3">Choose Nurse</h3>
                <div className="space-y-2">
                  {mockNurses.slice(0, 3).map((nurse) => (
                    <Card 
                      key={nurse.id}
                      className={`cursor-pointer ${selectedNurse?.id === nurse.id ? 'ring-2 ring-primary' : ''}`}
                      onClick={() => setSelectedNurse(nurse)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-medium">
                            {nurse.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="font-medium">{nurse.name}</p>
                            <p className="text-sm text-text-secondary">{nurse.specialties[0]}</p>
                          </div>
                          <div className="ml-auto text-sm">
                            ★ {nurse.rating}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </ModalContent>
        <ModalFooter>
          <Button variant="ghost" onClick={() => setShowBookingModal(false)}>
            Cancel
          </Button>
          <Button 
            onClick={handleBooking}
            disabled={!selectedDate || !selectedTime || !selectedNurse}
          >
            Schedule Call
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  )
}

export default TelehealthSystem