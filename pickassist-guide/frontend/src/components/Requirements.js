import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from './ProgressBar';
import { saveRequirements } from '../services/api';

const Requirements = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    workstations: 1,
    workspace_desc: '',
    lighting: 'good',
    accuracy_target: 99,
    target_users: [],
    language: 'English',
    start_date: '',
    budget: '25k-50k'
  });
  const [loading, setLoading] = useState(false);

  const languages = ['English', 'Hindi', 'Tamil', 'Telugu', 'Kannada', 'Bengali'];
  const userTypes = ['Visually Impaired', 'Low Vision', 'Mobility Impaired', 'Cognitive Challenges'];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      const updatedUsers = checked 
        ? [...formData.target_users, value]
        : formData.target_users.filter(u => u !== value);
      setFormData({ ...formData, target_users: updatedUsers });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await saveRequirements({
        ...formData,
        business_id: localStorage.getItem('businessId')
      });
      navigate('/summary');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <ProgressBar currentStep={3} />
      <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200">
        <h2 className="text-2xl font-bold mb-6">Deployment Requirements</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">No. of Workstations</label>
              <input 
                type="number" min="1" name="workstations" 
                className="w-full p-2 border rounded" 
                value={formData.workstations} onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Target Accuracy (%)</label>
              <input 
                type="number" min="0" max="100" name="accuracy_target" 
                className="w-full p-2 border rounded" 
                value={formData.accuracy_target} onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Workspace Environment</label>
            <textarea 
              name="workspace_desc" rows="2" placeholder="Describe the workbench layout, typical clutter, etc."
              className="w-full p-2 border rounded" 
              value={formData.workspace_desc} onChange={handleChange}
            ></textarea>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Ambient Lighting</label>
              <div className="flex gap-4">
                <label className="flex items-center"><input type="radio" name="lighting" value="good" checked={formData.lighting === 'good'} onChange={handleChange} className="mr-2"/> Good</label>
                <label className="flex items-center"><input type="radio" name="lighting" value="poor" checked={formData.lighting === 'poor'} onChange={handleChange} className="mr-2"/> Poor</label>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Audio Language</label>
              <select name="language" className="w-full p-2 border rounded" value={formData.language} onChange={handleChange}>
                {languages.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Target User Group</label>
            <div className="grid grid-cols-2 gap-2">
              {userTypes.map(user => (
                <label key={user} className="flex items-center text-sm">
                  <input 
                    type="checkbox" value={user} className="mr-2"
                    checked={formData.target_users.includes(user)}
                    onChange={handleChange}
                  /> {user}
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Expected Start Date</label>
              <input type="date" name="start_date" className="w-full p-2 border rounded" value={formData.start_date} onChange={handleChange} />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Budget Range (USD)</label>
              <select name="budget" className="w-full p-2 border rounded" value={formData.budget} onChange={handleChange}>
                <option value="<25k">Under 25k</option>
                <option value="25k-50k">25k - 50k</option>
                <option value="50k-100k">50k - 100k</option>
                <option value=">100k">Above 100k</option>
              </select>
            </div>
          </div>

          <div className="pt-4 flex gap-4">
            <button type="button" onClick={() => navigate('/model-selection')} className="flex-1 border py-3 rounded-lg font-bold text-gray-600 hover:bg-gray-50">Back</button>
            <button type="submit" disabled={loading} className="flex-1 bg-brand-blue text-white py-3 rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50">
              {loading ? 'Saving...' : 'Review Summary'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Requirements;
