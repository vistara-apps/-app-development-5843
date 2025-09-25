import React from "react"
import { Heart, Phone, Mail, MapPin } from "lucide-react"

const Footer = () => {
  return (
    <footer className="bg-surface border-t mt-auto">
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-text-primary">CareConnect Home</span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed max-w-md">
              Your trusted nursing care, delivered to your doorstep. Professional, compassionate care 
              for preventive health, chronic disease management, and wellness screenings.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-text-primary mb-3">Contact</h3>
            <div className="space-y-2 text-sm text-text-secondary">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>1-800-CARE-NOW</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>support@careconnect.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Available nationwide</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-text-primary mb-3">Services</h3>
            <div className="space-y-2 text-sm text-text-secondary">
              <div>On-Demand Visits</div>
              <div>Telehealth Follow-ups</div>
              <div>Health Screenings</div>
              <div>Chronic Disease Coaching</div>
            </div>
          </div>
        </div>

        <div className="border-t pt-6 mt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-text-secondary">
            © 2024 CareConnect Home. All rights reserved.
          </p>
          <div className="flex space-x-4 text-sm text-text-secondary mt-2 sm:mt-0">
            <span className="hover:text-primary cursor-pointer">Privacy Policy</span>
            <span className="hover:text-primary cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer