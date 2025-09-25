import React, { useState } from "react"
import { Menu, X, Calendar, Video, Activity, Heart } from "lucide-react"
import { Button } from "../ui/Button"

const Header = ({ activeTab, setActiveTab }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: Activity },
    { id: 'book', name: 'Book Visit', icon: Calendar },
    { id: 'telehealth', name: 'Telehealth', icon: Video },
    { id: 'screening', name: 'Screening', icon: Heart },
  ]

  return (
    <header className="bg-surface shadow-sm border-b">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-text-primary">CareConnect</span>
            <span className="text-sm text-text-secondary hidden sm:inline">Home</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <Button
                key={item.id}
                variant={activeTab === item.id ? "primary" : "ghost"}
                onClick={() => setActiveTab(item.id)}
                className="flex items-center space-x-2"
              >
                <item.icon className="w-4 h-4" />
                <span>{item.name}</span>
              </Button>
            ))}
          </nav>

          {/* User Profile */}
          <div className="flex items-center space-x-2">
            <div className="hidden sm:block text-right">
              <div className="text-sm font-medium">Sarah Johnson</div>
              <div className="text-xs text-text-secondary">Premium Plan</div>
            </div>
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white font-medium">
              SJ
            </div>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-2">
              {navigation.map((item) => (
                <Button
                  key={item.id}
                  variant={activeTab === item.id ? "primary" : "ghost"}
                  onClick={() => {
                    setActiveTab(item.id)
                    setIsMobileMenuOpen(false)
                  }}
                  className="justify-start flex items-center space-x-2"
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Button>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header