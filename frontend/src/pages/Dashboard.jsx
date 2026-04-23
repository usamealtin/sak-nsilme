import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import jsPDF from 'jspdf';
import Navbar from '../components/Navbar';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const { data } = await axios.get('http://localhost:5001/api/progress', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setProgress(data);
      } catch (error) {
        console.error('Failed to fetch progress', error);
      } finally {
        setLoading(false);
      }
    };
    if (user?.token) {
      fetchProgress();
    }
  }, [user]);

  const hasPassedGridQuiz = progress?.quizScores?.some(q => q.quizId === 'grid_basics_01' && q.passed);

  const generateCertificate = async () => {
    setGenerating(true);
    
    try {
      // 1. Mark as certified in backend
      if (!progress.isCertified) {
        await axios.post('http://localhost:5001/api/progress/certify', {}, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setProgress(prev => ({ ...prev, isCertified: true }));
      }

      // 2. Generate PDF using jsPDF
      const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: 'a4'
      });

      const width = doc.internal.pageSize.getWidth();
      const height = doc.internal.pageSize.getHeight();

      // Background color
      doc.setFillColor(248, 250, 252);
      doc.rect(0, 0, width, height, 'F');

      // Outer Border
      doc.setDrawColor(79, 70, 229); // Indigo 600
      doc.setLineWidth(8);
      doc.rect(20, 20, width - 40, height - 40);

      // Inner Border
      doc.setDrawColor(99, 102, 241); // Indigo 500
      doc.setLineWidth(2);
      doc.rect(30, 30, width - 60, height - 60);

      // Title
      doc.setFont("helvetica", "bold");
      doc.setFontSize(40);
      doc.setTextColor(31, 41, 55); 
      doc.text("Certificate of Completion", width / 2, 130, { align: "center" });

      // Subtitle
      doc.setFont("helvetica", "normal");
      doc.setFontSize(20);
      doc.setTextColor(75, 85, 99); 
      doc.text("This is proudly presented to", width / 2, 190, { align: "center" });

      // User Name
      doc.setFont("helvetica", "italic");
      doc.setFontSize(36);
      doc.setTextColor(79, 70, 229); 
      doc.text(user.name, width / 2, 240, { align: "center" });

      // Course text
      doc.setFont("helvetica", "normal");
      doc.setFontSize(18);
      doc.setTextColor(75, 85, 99); 
      doc.text("for successfully mastering the comprehensive", width / 2, 290, { align: "center" });
      
      doc.setFont("helvetica", "bold");
      doc.setFontSize(24);
      doc.setTextColor(31, 41, 55);
      doc.text("CSS Grid Layout Architecture", width / 2, 330, { align: "center" });
      
      // Footer / Date
      doc.setFont("helvetica", "normal");
      doc.setFontSize(12);
      const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
      doc.text(`Date Issued: ${dateStr}`, width / 2, 400, { align: "center" });
      doc.text("LearnCSS Platform • Developed by Team NextHive", width / 2, 420, { align: "center" });

      // Trigger Download
      doc.save(`${user.name.replace(/\s+/g, '_')}_Certificate.pdf`);

    } catch (error) {
      console.error('Failed to generate certificate', error);
      alert('Error generating certificate. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50 text-indigo-600 font-medium">Loading Dashboard...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <Navbar />

      <main className="p-8 max-w-7xl mx-auto space-y-8">
        
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-blue-500 rounded-2xl shadow-lg p-10 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl font-extrabold tracking-tight mb-2">Welcome back, {user?.name}!</h2>
            <p className="text-indigo-100 text-lg max-w-2xl">
              Ready to continue your journey? You've got CSS properties to master and layouts to conquer.
            </p>
          </div>
          <div className="absolute top-0 right-0 -mt-16 -mr-16 text-white opacity-10">
            <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 22h20L12 2zm0 4.2L17.5 19H6.5L12 6.2z"/></svg>
          </div>
        </div>

        {/* Course Modules & Certificate Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Modules Column */}
          <div className="md:col-span-2 space-y-6">
            <h3 className="text-2xl font-bold text-gray-900">Your Learning Path</h3>
            
            {/* CSS Grid Module Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-1 rounded">Module 1</span>
                    <h4 className="text-xl font-bold text-gray-900 mt-2">CSS Grid Basics</h4>
                  </div>
                  {hasPassedGridQuiz && (
                    <span className="flex items-center text-green-600 text-sm font-bold bg-green-50 px-3 py-1 rounded-full">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                      Completed
                    </span>
                  )}
                </div>
                <p className="text-gray-600 mb-6 text-sm">
                  Master the two-dimensional layout system that's transforming web design. Learn about rows, columns, gaps, and responsive positioning.
                </p>
                <div className="flex space-x-4">
                  <Link 
                    to="/lesson" 
                    className="flex-1 bg-gray-900 hover:bg-gray-800 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors text-center shadow-sm"
                  >
                    {hasPassedGridQuiz ? 'Review Lesson' : 'Start Lesson'}
                  </Link>
                  <Link 
                    to="/quiz" 
                    className="flex-1 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-2.5 px-4 rounded-lg transition-colors text-center shadow-sm"
                  >
                    {hasPassedGridQuiz ? 'Retake Quiz' : 'Take Quiz'}
                  </Link>
                </div>
              </div>
            </div>
            
            {/* Locked Module Placeholder */}
            <div className="bg-gray-50 rounded-xl border border-dashed border-gray-300 overflow-hidden opacity-75">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500 bg-gray-200 px-2 py-1 rounded flex items-center">
                      <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"></path></svg>
                      Locked Module
                    </span>
                    <h4 className="text-xl font-bold text-gray-500 mt-2">Flexbox Mastery</h4>
                  </div>
                </div>
                <p className="text-gray-500 mb-6 text-sm">
                  Coming soon! Complete the CSS Grid Basics module to unlock the next level of your frontend journey.
                </p>
              </div>
            </div>
          </div>

          {/* Certificate Column */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900">Achievements</h3>
            
            <div className={`rounded-xl border p-6 ${hasPassedGridQuiz ? 'bg-white shadow-sm border-green-200 relative overflow-hidden' : 'bg-gray-50 border-dashed border-gray-300'}`}>
              
              {hasPassedGridQuiz && (
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-green-400 to-green-500 rounded-bl-full shadow-sm"></div>
              )}

              <div className="text-center">
                <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4 ${hasPassedGridQuiz ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-400'}`}>
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                  </svg>
                </div>
                <h4 className={`text-lg font-bold ${hasPassedGridQuiz ? 'text-gray-900' : 'text-gray-500'}`}>LearnCSS Certified</h4>
                
                {hasPassedGridQuiz ? (
                  <>
                    <p className="text-sm text-gray-600 mt-2 mb-6">
                      You have successfully completed all requirements! Your official certificate is ready.
                    </p>
                    <button 
                      onClick={generateCertificate}
                      disabled={generating}
                      className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-3 px-4 rounded-lg shadow-md transition-all transform hover:-translate-y-0.5 disabled:opacity-75 disabled:cursor-wait"
                    >
                      {generating ? 'Generating PDF...' : 'Download Certificate 🎓'}
                    </button>
                  </>
                ) : (
                  <p className="text-sm text-gray-500 mt-2">
                    Complete the CSS Grid module and pass the quiz to unlock your official certificate.
                  </p>
                )}
              </div>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
