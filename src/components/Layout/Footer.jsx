import React from 'react';
import { Heart, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
                <Heart className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-lg font-bold">CareConnect Home</h3>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Professional nursing care delivered to your home. We connect you with licensed registered nurses 
              for preventive care, chronic disease management, and health screenings.
            </p>
            <div className="flex flex-col space-y-2">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-accent" />
                <span className="text-sm">24/7 Support: (555) 123-CARE</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-accent" />
                <span className="text-sm">support@careconnecthome.com</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>On-Demand Nurse Visits</li>
              <li>Telehealth Follow-ups</li>
              <li>Health Screenings</li>
              <li>Chronic Disease Coaching</li>
              <li>Medication Management</li>
              <li>Wellness Programs</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Help Center</li>
              <li>Contact Us</li>
              <li>Insurance Coverage</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Nurse Resources</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-gray-300 mb-4 md:mb-0">
            © 2024 CareConnect Home. All rights reserved. Licensed healthcare provider.
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-300">
            <span>🏥 State Licensed</span>
            <span>🔒 HIPAA Compliant</span>
            <span>✓ Insured</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;