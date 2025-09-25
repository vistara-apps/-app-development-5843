import React from "react"
import { Calendar, Clock, CheckCircle, AlertCircle, TrendingUp, Heart } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "./ui/Card"
import { Button } from "./ui/Button"
import { mockAppointments, mockHealthRecords } from "../data/mockData"
import { formatDate, formatTime } from "../lib/utils"

const Dashboard = ({ setActiveTab }) => {
  const upcomingAppointments = mockAppointments.filter(apt => apt.status === 'Scheduled')
  const recentRecords = mockHealthRecords.slice(0, 2)

  const stats = [
    {
      title: "Upcoming Appointments",
      value: upcomingAppointments.length,
      icon: Calendar,
      color: "text-primary"
    },
    {
      title: "This Month's Visits",
      value: "3",
      icon: CheckCircle,
      color: "text-accent"
    },
    {
      title: "Health Score",
      value: "92",
      icon: TrendingUp,
      color: "text-accent"
    },
    {
      title: "Days Since Last Visit",
      value: "5",
      icon: Heart,
      color: "text-secondary"
    }
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Welcome back, Sarah!</h1>
        <p className="text-primary-foreground/80">
          Your next appointment is tomorrow at 2:00 PM with Sarah Martinez, RN
        </p>
        <Button 
          variant="outline" 
          className="mt-4 bg-white/10 border-white/20 text-white hover:bg-white/20"
          onClick={() => setActiveTab('book')}
        >
          Book New Visit
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>Upcoming Appointments</span>
            </CardTitle>
            <CardDescription>Your scheduled visits and calls</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingAppointments.length === 0 ? (
              <div className="text-center py-4">
                <p className="text-text-secondary">No upcoming appointments</p>
                <Button 
                  variant="outline" 
                  className="mt-2"
                  onClick={() => setActiveTab('book')}
                >
                  Schedule Visit
                </Button>
              </div>
            ) : (
              upcomingAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-start space-x-3 p-3 bg-background rounded-md">
                  <div className="flex-shrink-0">
                    {appointment.type === 'Telehealth' ? (
                      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                        <Clock className="w-5 h-5 text-accent" />
                      </div>
                    ) : (
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-primary" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{appointment.type}</p>
                    <p className="text-sm text-text-secondary">{appointment.nurseName}</p>
                    <p className="text-xs text-text-secondary">
                      {formatDate(new Date(appointment.date))} at {formatTime(appointment.time)}
                    </p>
                    <p className="text-xs text-text-secondary mt-1">{appointment.reason}</p>
                  </div>
                  <Button variant="ghost" size="sm">
                    View
                  </Button>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Recent Health Records */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Heart className="w-5 h-5" />
              <span>Recent Health Records</span>
            </CardTitle>
            <CardDescription>Your latest vital signs and test results</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentRecords.map((record) => (
              <div key={record.id} className="p-3 bg-background rounded-md">
                <div className="flex justify-between items-start mb-2">
                  <p className="font-medium text-sm">{record.type}</p>
                  <p className="text-xs text-text-secondary">{formatDate(new Date(record.date))}</p>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                  {Object.entries(record.results).map(([key, value]) => (
                    <div key={key}>
                      <span className="text-text-secondary capitalize">{key.replace(/([A-Z])/g, ' $1')}: </span>
                      <span className="font-medium">{value}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-text-secondary">{record.notes}</p>
              </div>
            ))}
            {recentRecords.length === 0 && (
              <div className="text-center py-4">
                <p className="text-text-secondary">No recent records</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common tasks and services</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button 
              variant="outline" 
              className="h-auto p-4 flex flex-col items-center space-y-2"
              onClick={() => setActiveTab('book')}
            >
              <Calendar className="w-6 h-6" />
              <span className="text-sm">Book Visit</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto p-4 flex flex-col items-center space-y-2"
              onClick={() => setActiveTab('telehealth')}
            >
              <Clock className="w-6 h-6" />
              <span className="text-sm">Schedule Call</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto p-4 flex flex-col items-center space-y-2"
              onClick={() => setActiveTab('screening')}
            >
              <Heart className="w-6 h-6" />
              <span className="text-sm">Health Screening</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto p-4 flex flex-col items-center space-y-2"
            >
              <AlertCircle className="w-6 h-6" />
              <span className="text-sm">Emergency</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Dashboard