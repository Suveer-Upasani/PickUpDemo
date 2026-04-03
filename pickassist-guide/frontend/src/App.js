import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './components/Landing';
import Registration from './components/Registration';
import ModelSelection from './components/ModelSelection';
import Requirements from './components/Requirements';
import Summary from './components/Summary';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
        <header className="bg-brand-dark text-white p-4 shadow-md">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">PickAssist Guide</h1>
            <nav>
              <span className="text-sm font-medium opacity-80">Prototype v1.0</span>
            </nav>
          </div>
        </header>
        <main className="container mx-auto py-8 px-4">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/register" element={<Registration />} />
            <Route path="/model-selection" element={<ModelSelection />} />
            <Route path="/requirements" element={<Requirements />} />
            <Route path="/summary" element={<Summary />} />
          </Routes>
        </main>
        <footer className="bg-gray-100 border-t py-6 text-center text-gray-500 text-sm">
          &copy; 2024 PickAssist Guide. Empowering specially abled individuals.
        </footer>
      </div>
    </Router>
  );
}

export default App;
