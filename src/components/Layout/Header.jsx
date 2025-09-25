import React from 'react';
import { Heart, Menu, User, Calendar, Home } from 'lucide-react';
import { useUser } from '../../context/UserContext';

const Header = ({ onNavigate, currentView, onShowAuth }) => {
  const { user } = useUser();

  return (
    <header className="bg-surface shadow-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-text-primary">CareConnect Home</h1>
              <p className="text-xs text-text-secondary hidden sm:block">Trusted nursing care at home</p>
            </div>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => onNavigate('dashboard')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                currentView === 'dashboard' 
                  ? 'text-primary bg-blue-50' 
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Home className="h-4 w-4" />
              <span>Dashboard</span>
            </button>
            <button
              onClick={() => onNavigate('booking')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                currentView === 'booking' 
                  ? 'text-primary bg-blue-50' 
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Calendar className="h-4 w-4" />
              <span>Book Service</span>
            </button>
          </nav>

          {/* User Profile */}
          <div className="flex items-center space-x-4">
            {user.isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-medium text-text-primary">{user.name}</p>
                  <p className="text-xs text-text-secondary">{user.subscriptionTier}</p>
                </div>
                <div className="flex items-center justify-center w-8 h-8 bg-accent rounded-full">
                  <User className="h-4 w-4 text-white" />
                </div>
              </div>
            ) : (
              <button
                onClick={onShowAuth}
                className="btn-primary text-sm"
              >
                Sign In
              </button>
            )}

            {/* Mobile menu button */}
            <button className="md:hidden p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-gray-100">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="md:hidden py-4 border-t border-gray-100">
          <div className="flex space-x-4">
            <button
              onClick={() => onNavigate('dashboard')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                currentView === 'dashboard' 
                  ? 'text-primary bg-blue-50' 
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Home className="h-4 w-4" />
              <span>Dashboard</span>
            </button>
            <button
              onClick={() => onNavigate('booking')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                currentView === 'booking' 
                  ? 'text-primary bg-blue-50' 
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Calendar className="h-4 w-4" />
              <span>Book Service</span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;