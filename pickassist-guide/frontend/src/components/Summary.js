import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from './ProgressBar';
import { getSummary, triggerMockTrain } from '../services/api';

const Summary = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [training, setTraining] = useState(false);
  const [trained, setTrained] = useState(false);

  useEffect(() => {
    const fetchSummary = async () => {
      const id = localStorage.getItem('businessId');
      if (!id) {
        navigate('/');
        return;
      }
      try {
        const response = await getSummary(id);
        setData(response.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchSummary();
  }, [navigate]);

  const handleTrain = async () => {
    setTraining(true);
    try {
      await triggerMockTrain();
      setTrained(true);
    } catch (err) {
      console.error(err);
    } finally {
      setTraining(false);
    }
  };

  if (!data) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <ProgressBar currentStep={4} />
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-6">
          <section className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="text-lg font-bold mb-4 border-b pb-2">Business Profile</h3>
            <div className="grid grid-cols-2 gap-y-2 text-sm">
              <span className="text-gray-500">Name:</span> <span className="font-medium">{data.registration.name}</span>
              <span className="text-gray-500">Industry:</span> <span className="font-medium">{data.registration.industry}</span>
              <span className="text-gray-500">Contact:</span> <span className="font-medium">{data.registration.contact_person}</span>
              <span className="text-gray-500">Employees:</span> <span className="font-medium">{data.registration.employee_count}</span>
            </div>
          </section>

          <section className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="text-lg font-bold mb-4 border-b pb-2">AI Model Selection</h3>
            <div className="space-y-2 text-sm">
              <p><span className="text-gray-500">Type:</span> <span className="font-medium capitalize">{data.model.type}</span></p>
              {data.model.type === 'pretrained' ? (
                <>
                  <p><span className="text-gray-500">Template:</span> <span className="font-medium capitalize">{data.model.pretrained_option}</span></p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {data.model.parts_required?.map(p => <span key={p} className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs border border-blue-100">{p}</span>)}
                  </div>
                </>
              ) : (
                <p><span className="text-gray-500">Images Uploaded:</span> <span className="font-medium">{data.model.uploaded_images?.length} files</span></p>
              )}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="text-lg font-bold mb-4 border-b pb-2">Deployment Specs</h3>
            <div className="grid grid-cols-2 gap-y-2 text-sm">
              <span className="text-gray-500">Workstations:</span> <span className="font-medium">{data.requirements.workstations}</span>
              <span className="text-gray-500">Language:</span> <span className="font-medium">{data.requirements.language}</span>
              <span className="text-gray-500">Accuracy Goal:</span> <span className="font-medium">{data.requirements.accuracy_target}%</span>
              <span className="text-gray-500">Budget Range:</span> <span className="font-medium font-mono">{data.requirements.budget}</span>
            </div>
            <div className="mt-4">
              <span className="text-gray-500 text-xs block mb-1">Target Users:</span>
              <div className="flex flex-wrap gap-1">
                {data.requirements.target_users?.map(u => <span key={u} className="bg-gray-100 px-2 py-0.5 rounded text-xs">{u}</span>)}
              </div>
            </div>
          </section>

          <div className="bg-brand-dark text-white p-8 rounded-xl shadow-lg text-center">
            {trained ? (
              <div className="animate-fade-in">
                <div className="text-4xl mb-2">✅</div>
                <h3 className="text-xl font-bold mb-2">Model Ready!</h3>
                <p className="text-sm opacity-80 mb-6">Your custom AI model has been provisioned and is ready for edge deployment.</p>
                <button className="w-full bg-white text-brand-dark py-3 rounded-lg font-bold hover:bg-gray-100">
                  Download Deployment Guide
                </button>
              </div>
            ) : (
              <div>
                <h3 className="text-xl font-bold mb-2">Ready to Deploy?</h3>
                <p className="text-sm opacity-80 mb-6">Initialize the AI training process for your specific factory environment.</p>
                <button 
                  onClick={handleTrain}
                  disabled={training}
                  className="w-full bg-brand-blue text-white py-3 rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50"
                >
                  {training ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Training in Progress...
                    </span>
                  ) : (
                    data.model.type === 'custom' ? 'Request Model Training' : 'Provision Hardware Kit'
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-12 text-center p-8 border-2 border-brand-blue/20 rounded-2xl bg-brand-blue/5">
        <h3 className="text-xl font-bold text-brand-blue mb-2">Final Step: On-site Verification</h3>
        <p className="text-gray-600 max-w-xl mx-auto">
          Our team will contact you within 24 hours to schedule a webcam calibration session 
          and dispatch the PickAssist Guide hardware kits to your facility.
        </p>
      </div>
    </div>
  );
};

export default Summary;
