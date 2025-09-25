import React, { useState } from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Dashboard from './components/Dashboard'
import BookingSystem from './components/BookingSystem'
import TelehealthSystem from './components/TelehealthSystem'
import HealthScreening from './components/HealthScreening'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard setActiveTab={setActiveTab} />
      case 'book':
        return <BookingSystem />
      case 'telehealth':
        return <TelehealthSystem />
      case 'screening':
        return <HealthScreening />
      default:
        return <Dashboard setActiveTab={setActiveTab} />
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1">
        <div className="container py-6">
          {renderContent()}
        </div>
      </main>
      
      <Footer />
    </div>
  )
}

export default App