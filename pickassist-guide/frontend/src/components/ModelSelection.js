import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from './ProgressBar';
import { selectModel } from '../services/api';

const ModelSelection = () => {
  const navigate = useNavigate();
  const [modelType, setModelType] = useState('pretrained');
  const [pretrainedOption, setPretrainedOption] = useState('fasteners');
  const [selectedParts, setSelectedParts] = useState([]);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const pretrainedModels = [
    { id: 'fasteners', name: 'Fastener Kit', parts: ['Nuts', 'Bolts', 'Washers', 'Screws'] },
    { id: 'electronics', name: 'Electronics Assembly', parts: ['Resistors', 'Capacitors', 'Diodes', 'ICs'] },
    { id: 'generic', name: 'Generic Counting', parts: ['Blocks', 'Spheres', 'Plates'] }
  ];

  const handlePartToggle = (part) => {
    if (selectedParts.includes(part)) {
      setSelectedParts(selectedParts.filter(p => p !== part));
    } else {
      setSelectedParts([...selectedParts, part]);
    }
  };

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append('business_id', localStorage.getItem('businessId'));
    formData.append('type', modelType);
    
    if (modelType === 'pretrained') {
      formData.append('pretrained_option', pretrainedOption);
      selectedParts.forEach(part => formData.append('parts_required[]', part));
    } else {
      files.forEach(file => formData.append('images[]', file));
    }

    try {
      await selectModel(formData);
      navigate('/requirements');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <ProgressBar currentStep={2} />
      <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200">
        <h2 className="text-2xl font-bold mb-6">Model Configuration</h2>
        
        <div className="flex mb-8 bg-gray-100 p-1 rounded-lg">
          <button 
            className={`flex-1 py-2 rounded-md font-bold transition-all ${modelType === 'pretrained' ? 'bg-white shadow-sm text-brand-blue' : 'text-gray-500'}`}
            onClick={() => setModelType('pretrained')}
          >
            Pre-trained Model
          </button>
          <button 
            className={`flex-1 py-2 rounded-md font-bold transition-all ${modelType === 'custom' ? 'bg-white shadow-sm text-brand-blue' : 'text-gray-500'}`}
            onClick={() => setModelType('custom')}
          >
            Custom Training
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {modelType === 'pretrained' ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Select Industry Template</label>
                <div className="grid grid-cols-1 gap-3">
                  {pretrainedModels.map(model => (
                    <label key={model.id} className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${pretrainedOption === model.id ? 'border-brand-blue bg-blue-50' : 'hover:bg-gray-50'}`}>
                      <input 
                        type="radio" 
                        name="pretrained" 
                        className="mr-3" 
                        checked={pretrainedOption === model.id}
                        onChange={() => setPretrainedOption(model.id)}
                      />
                      <div>
                        <span className="font-bold block">{model.name}</span>
                        <span className="text-xs text-gray-500">Includes {model.parts.join(', ')}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Select Parts to Track</label>
                <div className="flex flex-wrap gap-2">
                  {pretrainedModels.find(m => m.id === pretrainedOption)?.parts.map(part => (
                    <button
                      key={part}
                      type="button"
                      onClick={() => handlePartToggle(part)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedParts.includes(part) ? 'bg-brand-blue text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                      {part}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4 text-center py-8 border-2 border-dashed border-gray-300 rounded-xl">
              <div className="text-4xl mb-2">📸</div>
              <h3 className="font-bold">Upload Part Images</h3>
              <p className="text-sm text-gray-500 mb-4 px-8">Upload 10-20 clear photos of your parts from different angles to start custom training.</p>
              <input 
                multiple 
                type="file" 
                accept="image/*" 
                className="hidden" 
                id="file-upload" 
                onChange={handleFileChange}
              />
              <label 
                htmlFor="file-upload" 
                className="inline-block bg-white border-2 border-brand-blue text-brand-blue px-6 py-2 rounded-lg font-bold cursor-pointer hover:bg-blue-50"
              >
                Select Images
              </label>
              {files.length > 0 && (
                <p className="mt-2 text-sm font-semibold text-green-600">{files.length} images selected</p>
              )}
            </div>
          )}

          <div className="pt-4 flex gap-4">
            <button 
              type="button" 
              onClick={() => navigate('/register')}
              className="flex-1 border py-3 rounded-lg font-bold text-gray-600 hover:bg-gray-50"
            >
              Back
            </button>
            <button 
              disabled={loading}
              type="submit"
              className="flex-1 bg-brand-blue text-white py-3 rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Continue'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModelSelection;
