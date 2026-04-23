import React from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar />
      
      {/* Hero Section */}
      <main className="flex-grow flex items-center justify-center text-center px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight sm:text-6xl mb-6">
            Master Modern <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">CSS Layouts</span>
          </h1>
          <p className="mt-4 text-xl text-gray-500 mb-10">
            Learn CSS Grid, Flexbox, and modern styling techniques through interactive, hands-on coding modules. Build real layouts right in your browser.
          </p>
          <div className="flex justify-center space-x-4">
            <Link 
              to="/lesson" 
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transform hover:-translate-y-0.5 transition-all"
            >
              Start Learning Now
            </Link>
            <Link 
              to="/tutorials" 
              className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-bold py-3 px-8 rounded-xl shadow-sm transition-all"
            >
              Browse Tutorials
            </Link>
          </div>
        </div>
      </main>

      {/* Feature Section */}
      <section className="bg-white py-20 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="bg-indigo-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl">💻</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Live Code Editor</h3>
              <p className="text-gray-500">Write CSS and see the results instantly with our integrated Monaco editor.</p>
            </div>
            <div>
              <div className="bg-green-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl">🎯</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Interactive Quizzes</h3>
              <p className="text-gray-500">Test your knowledge with drag-and-drop assessments to solidify your understanding.</p>
            </div>
            <div>
              <div className="bg-yellow-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl">🎓</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Earn Certificates</h3>
              <p className="text-gray-500">Pass the modules and automatically generate a polished PDF certificate of completion.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
