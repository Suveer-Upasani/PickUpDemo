import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="max-w-4xl mx-auto text-center py-12">
      <h2 className="text-4xl font-extrabold text-brand-dark mb-6">
        Empowering Inclusivity in Manufacturing
      </h2>
      <p className="text-xl text-gray-600 mb-10 leading-relaxed">
        PickAssist Guide uses AI-powered computer vision and voice guidance to enable 
        specially abled individuals to excel in visual inspection and manual assembly tasks.
      </p>
      
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-3xl mb-4">👁️</div>
          <h3 className="font-bold text-lg mb-2">Real-time Vision</h3>
          <p className="text-sm text-gray-500">Identifies parts and hand gestures using standard webcams.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-3xl mb-4">🎙️</div>
          <h3 className="font-bold text-lg mb-2">Voice Guidance</h3>
          <p className="text-sm text-gray-500">Step-by-step audio instructions for independent work.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-3xl mb-4">🤝</div>
          <h3 className="font-bold text-lg mb-2">Dignified Work</h3>
          <p className="text-sm text-gray-500">Creating meaningful employment opportunities for everyone.</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Link 
          to="/register" 
          className="bg-brand-blue text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg high-contrast-focus"
        >
          Get Started - Factory Onboarding
        </Link>
        <button className="bg-white text-brand-blue border-2 border-brand-blue px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors high-contrast-focus">
          Watch Demo
        </button>
      </div>
    </div>
  );
};

export default Landing;
