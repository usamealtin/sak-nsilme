import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Quiz = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // Draggable Options
  const [options] = useState([
    { id: 'opt1', text: 'display: flex;' },
    { id: 'opt2', text: 'grid-template-columns: 1fr 1fr;' },
    { id: 'opt3', text: 'display: grid;' },
    { id: 'opt4', text: 'justify-content: center;' }
  ]);
  
  // Drop Zones State
  const [dropZone1, setDropZone1] = useState(null);
  const [dropZone2, setDropZone2] = useState(null);
  
  // Feedback State
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(null);
  const [saving, setSaving] = useState(false);

  // Drag & Drop Handlers
  const handleDragStart = (e, item) => {
    e.dataTransfer.setData('draggedItem', JSON.stringify(item));
  };

  const handleDragOver = (e) => {
    e.preventDefault(); // Allows dropping
  };

  const handleDrop = (e, zoneId) => {
    e.preventDefault();
    const itemData = e.dataTransfer.getData('draggedItem');
    if (itemData) {
      const item = JSON.parse(itemData);
      if (zoneId === 1) setDropZone1(item);
      if (zoneId === 2) setDropZone2(item);
    }
  };

  const clearZone = (zoneId) => {
    if (zoneId === 1) setDropZone1(null);
    if (zoneId === 2) setDropZone2(null);
    setIsSubmitted(false); // Reset if they change answers after submitting
  };

  const handleSubmit = async () => {
    setIsSubmitted(true);
    let currentScore = 0;
    
    // Validation Logic:
    // Zone 1 expects 'display: grid;' (opt3)
    // Zone 2 expects 'grid-template-columns: 1fr 1fr;' (opt2)
    if (dropZone1?.id === 'opt3') currentScore += 50;
    if (dropZone2?.id === 'opt2') currentScore += 50;
    
    setScore(currentScore);
    
    // Save to Backend
    if (user?.token) {
      setSaving(true);
      try {
        await axios.post(
          'http://localhost:5001/api/progress/quiz',
          {
            quizId: 'grid_basics_01',
            score: currentScore,
            passed: currentScore === 100
          },
          {
            headers: {
              Authorization: `Bearer ${user.token}`
            }
          }
        );
      } catch (error) {
        console.error('Failed to save progress', error);
      } finally {
        setSaving(false);
      }
    }
  };

  const handleNext = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar />
      <div className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 p-8">
          
          <div className="text-center mb-10">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Interactive Assessment</h1>
            <p className="mt-3 text-lg text-gray-500">
              Drag and drop the correct CSS properties to complete the Grid layout.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-8">
          {/* Options Panel */}
          <div className="md:w-1/3 bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">CSS Properties</h2>
            <div className="space-y-3">
              {options.map((item) => (
                <div
                  key={item.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, item)}
                  className="bg-indigo-50 border border-indigo-200 text-indigo-700 p-3 rounded-lg font-mono text-sm cursor-grab active:cursor-grabbing hover:bg-indigo-100 transition-colors shadow-sm"
                >
                  {item.text}
                </div>
              ))}
            </div>
            <div className="mt-6 bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <p className="text-xs font-medium text-yellow-800">
                💡 Drag these blocks into the empty slots in the code editor on the right.
              </p>
            </div>
          </div>

          {/* Code Editor Panel */}
          <div className="md:w-2/3 bg-[#1e1e1e] p-8 rounded-2xl shadow-xl border border-gray-800 font-mono text-sm text-gray-300">
            <div className="mb-4 text-gray-500">// Task: Create a 2-column grid container</div>
            
            <div><span className="text-pink-400">.container</span> {'{'}</div>
            
            <div className="pl-6 py-2 space-y-4">
              {/* Drop Zone 1 */}
              <div className="flex items-center">
                <div 
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, 1)}
                  className={`flex-grow min-h-[40px] rounded border-2 border-dashed flex items-center px-3 transition-colors ${
                    dropZone1 ? 'border-green-500/50 bg-green-500/10' : 'border-gray-600 bg-gray-800/50'
                  }`}
                >
                  {dropZone1 ? (
                    <div className="flex justify-between items-center w-full">
                      <span className="text-green-400">{dropZone1.text}</span>
                      <button onClick={() => clearZone(1)} className="text-gray-500 hover:text-red-400 ml-4 font-sans text-xs">✕</button>
                    </div>
                  ) : (
                    <span className="text-gray-600">Drop property here...</span>
                  )}
                </div>
              </div>

              {/* Drop Zone 2 */}
              <div className="flex items-center">
                <div 
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, 2)}
                  className={`flex-grow min-h-[40px] rounded border-2 border-dashed flex items-center px-3 transition-colors ${
                    dropZone2 ? 'border-green-500/50 bg-green-500/10' : 'border-gray-600 bg-gray-800/50'
                  }`}
                >
                  {dropZone2 ? (
                    <div className="flex justify-between items-center w-full">
                      <span className="text-green-400">{dropZone2.text}</span>
                      <button onClick={() => clearZone(2)} className="text-gray-500 hover:text-red-400 ml-4 font-sans text-xs">✕</button>
                    </div>
                  ) : (
                    <span className="text-gray-600">Drop property here...</span>
                  )}
                </div>
              </div>

              <div><span className="text-blue-300">gap</span>: <span className="text-orange-300">15px</span>;</div>
            </div>
            
            <div>{'}'}</div>

            {/* Action Area */}
            <div className="mt-8 border-t border-gray-700 pt-6 flex justify-between items-center">
              {!isSubmitted ? (
                <button
                  onClick={handleSubmit}
                  disabled={!dropZone1 || !dropZone2}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-sans"
                >
                  Submit Answer
                </button>
              ) : (
                <div className="w-full">
                  {score === 100 ? (
                    <div className="bg-green-900/40 border border-green-500/50 text-green-400 p-4 rounded-lg flex justify-between items-center">
                      <div>
                        <p className="font-bold font-sans">🎉 Perfect Score!</p>
                        <p className="text-sm font-sans mt-1">Your progress has been saved securely to the database.</p>
                      </div>
                      <button 
                        onClick={() => user ? navigate('/dashboard') : navigate('/register')}
                        className="bg-green-500 text-white font-bold py-2 px-4 rounded hover:bg-green-400 font-sans shadow"
                      >
                        {saving ? 'Saving...' : (user ? 'Go to Dashboard →' : 'Sign up to Claim Certificate →')}
                      </button>
                    </div>
                  ) : (
                    <div className="bg-red-900/40 border border-red-500/50 text-red-400 p-4 rounded-lg flex justify-between items-center">
                      <div>
                        <p className="font-bold font-sans">Oops! Not quite right.</p>
                        <p className="text-sm font-sans mt-1">Score: {score}/100. Try again!</p>
                      </div>
                      <button 
                        onClick={() => { clearZone(1); clearZone(2); }}
                        className="bg-red-500 text-white font-bold py-2 px-4 rounded hover:bg-red-400 font-sans shadow"
                      >
                        Retry
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
