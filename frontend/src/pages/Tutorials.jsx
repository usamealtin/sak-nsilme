import React from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

const Tutorials = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex-grow">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">Tutorial Library</h1>
          <p className="mt-4 text-xl text-gray-500">Explore our comprehensive collection of CSS guides.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Active Tutorial */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="h-48 bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center p-6">
              <span className="text-white font-extrabold text-4xl tracking-widest uppercase opacity-90 border-4 border-white/20 p-4">GRID</span>
            </div>
            <div className="p-6">
              <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md uppercase tracking-wider">Interactive</span>
              <h3 className="text-xl font-bold text-gray-900 mt-3 mb-2">CSS Grid Architecture</h3>
              <p className="text-gray-600 text-sm mb-6">Learn how to build complex, 2D layouts using the powerful CSS Grid module. Includes live coding and quizzes.</p>
              <Link to="/lesson" className="block text-center w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-2 px-4 rounded-lg transition-colors">Start Tutorial</Link>
            </div>
          </div>

          {/* Locked Tutorials */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden opacity-75">
            <div className="h-48 bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center p-6">
              <span className="text-white font-extrabold text-4xl tracking-widest uppercase opacity-90 border-4 border-white/20 p-4">FLEX</span>
            </div>
            <div className="p-6">
              <span className="text-xs font-bold text-pink-600 bg-pink-50 px-2 py-1 rounded-md uppercase tracking-wider">Coming Soon</span>
              <h3 className="text-xl font-bold text-gray-900 mt-3 mb-2">Flexbox Mastery</h3>
              <p className="text-gray-600 text-sm mb-6">Master 1D layouts with Flexbox. Perfectly align items and distribute space within a container effortlessly.</p>
              <button disabled className="block w-full bg-gray-100 text-gray-400 font-medium py-2 px-4 rounded-lg cursor-not-allowed">Locked</button>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden opacity-75">
            <div className="h-48 bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center p-6">
              <span className="text-white font-extrabold text-4xl tracking-widest uppercase opacity-90 border-4 border-white/20 p-4">ANIM</span>
            </div>
            <div className="p-6">
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md uppercase tracking-wider">Coming Soon</span>
              <h3 className="text-xl font-bold text-gray-900 mt-3 mb-2">CSS Animations</h3>
              <p className="text-gray-600 text-sm mb-6">Bring your interfaces to life using CSS keyframes and transitions. Build delightful micro-interactions.</p>
              <button disabled className="block w-full bg-gray-100 text-gray-400 font-medium py-2 px-4 rounded-lg cursor-not-allowed">Locked</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tutorials;
