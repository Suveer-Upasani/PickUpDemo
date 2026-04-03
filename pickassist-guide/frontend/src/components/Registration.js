import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from './ProgressBar';
import { registerBusiness } from '../services/api';

const Registration = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    contact_person: '',
    email: '',
    phone: '',
    address: '',
    employee_count: '',
    industry: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const industries = ['Automotive', 'Electronics', 'Fasteners', 'Pharma', 'Assembly', 'Other'];
  const employeeRanges = ['1-50', '51-200', '201-500', '500+'];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await registerBusiness(formData);
      localStorage.setItem('businessId', response.data.id);
      navigate('/model-selection');
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <ProgressBar currentStep={1} />
      <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200">
        <h2 className="text-2xl font-bold mb-6">Business Registration</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1" htmlFor="name">Business Name *</label>
              <input 
                required 
                className="w-full p-2 border rounded focus:ring-2 focus:ring-brand-blue outline-none" 
                id="name" name="name" type="text" value={formData.name} onChange={handleChange} 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1" htmlFor="contact_person">Contact Person *</label>
              <input 
                required 
                className="w-full p-2 border rounded focus:ring-2 focus:ring-brand-blue outline-none" 
                id="contact_person" name="contact_person" type="text" value={formData.contact_person} onChange={handleChange} 
              />
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1" htmlFor="email">Email Address *</label>
              <input 
                required 
                className="w-full p-2 border rounded focus:ring-2 focus:ring-brand-blue outline-none" 
                id="email" name="email" type="email" value={formData.email} onChange={handleChange} 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1" htmlFor="phone">Phone Number</label>
              <input 
                className="w-full p-2 border rounded focus:ring-2 focus:ring-brand-blue outline-none" 
                id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} 
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1" htmlFor="address">Factory Address</label>
            <textarea 
              className="w-full p-2 border rounded focus:ring-2 focus:ring-brand-blue outline-none" 
              id="address" name="address" rows="2" value={formData.address} onChange={handleChange}
            ></textarea>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1" htmlFor="industry">Industry *</label>
              <select 
                required 
                className="w-full p-2 border rounded focus:ring-2 focus:ring-brand-blue outline-none" 
                id="industry" name="industry" value={formData.industry} onChange={handleChange}
              >
                <option value="">Select Industry</option>
                {industries.map(i => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1" htmlFor="employee_count">Employee Count *</label>
              <select 
                required 
                className="w-full p-2 border rounded focus:ring-2 focus:ring-brand-blue outline-none" 
                id="employee_count" name="employee_count" value={formData.employee_count} onChange={handleChange}
              >
                <option value="">Select Range</option>
                {employeeRanges.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
          </div>

          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

          <div className="pt-4">
            <button 
              disabled={loading}
              className="w-full bg-brand-blue text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors disabled:opacity-50"
              type="submit"
            >
              {loading ? 'Registering...' : 'Continue to Model Selection'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Registration;
