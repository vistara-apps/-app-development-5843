import React from 'react';
import { Activity, FileText, TrendingUp, AlertCircle } from 'lucide-react';
import { useUser } from '../../context/UserContext';

const HealthOverview = () => {
  const { healthRecords } = useUser();
  
  const recentRecords = healthRecords
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-text-primary">Health Overview</h2>
        <button className="text-sm text-primary hover:underline">View All Records</button>
      </div>
      
      {/* Health Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-green-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Activity className="h-5 w-5 text-green-600" />
            <span className="text-sm font-medium text-green-800">Blood Pressure</span>
          </div>
          <p className="text-lg font-semibold text-green-900">125/82</p>
          <p className="text-xs text-green-600">Normal range</p>
        </div>
        
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium text-blue-800">Glucose</span>
          </div>
          <p className="text-lg font-semibold text-blue-900">140 mg/dL</p>
          <p className="text-xs text-blue-600">Slightly elevated</p>
        </div>
        
        <div className="bg-yellow-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <AlertCircle className="h-5 w-5 text-yellow-600" />
            <span className="text-sm font-medium text-yellow-800">Next Screening</span>
          </div>
          <p className="text-lg font-semibold text-yellow-900">7 days</p>
          <p className="text-xs text-yellow-600">Cholesterol check</p>
        </div>
      </div>
      
      {/* Recent Records */}
      <div>
        <h3 className="font-medium text-text-primary mb-4">Recent Health Records</h3>
        <div className="space-y-3">
          {recentRecords.map((record) => (
            <div key={record.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-full">
                <FileText className="h-4 w-4 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium text-text-primary">{record.type}</h4>
                  <span className="text-xs text-text-secondary">{record.date}</span>
                </div>
                <p className="text-sm text-text-secondary mt-1">{record.notes}</p>
                <p className="text-xs text-text-secondary mt-1">by {record.nurseName}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Health Tips */}
      <div className="mt-6 p-4 bg-accent/10 rounded-lg">
        <h4 className="font-medium text-text-primary mb-2">Today's Health Tip</h4>
        <p className="text-sm text-text-secondary">
          Monitor your blood glucose levels regularly and maintain consistent meal times 
          to help manage your diabetes effectively. Consider a 10-minute walk after meals.
        </p>
      </div>
    </div>
  );
};

export default HealthOverview;