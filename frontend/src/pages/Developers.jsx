import React from 'react';
import Navbar from '../components/Navbar';

const Developers = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-grow">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">About Team NextHive</h1>
          <p className="mt-4 text-xl text-gray-500">The creators behind the LearnCSS platform.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden p-10 text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-indigo-600 to-blue-500 rounded-full mx-auto flex items-center justify-center shadow-lg mb-6">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">CEIT 436 Final Project</h2>
          <p className="text-indigo-600 font-semibold mb-8 uppercase tracking-wider">MERN Stack Migration</p>
          
          <div className="max-w-2xl mx-auto text-left text-gray-700">
            <p className="mb-4 text-lg">
              LearnCSS started as a static HTML/CSS prototype designed to teach modern web layouts visually. 
            </p>
            <p className="mb-4 text-lg">
              For our Final Progress Report, we transitioned the entire platform into a robust <strong>Learning Management System (LMS)</strong> using the MERN stack (MongoDB, Express, React, Node.js).
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 text-left border-t pt-8">
              <div>
                <h4 className="font-bold text-gray-900 mb-2">Frontend Stack</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>React (Vite)</li>
                  <li>Tailwind CSS v4</li>
                  <li>Monaco Editor</li>
                  <li>jsPDF</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-2">Backend Stack</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Node.js & Express</li>
                  <li>MongoDB & Mongoose</li>
                  <li>JWT Authentication</li>
                  <li>bcryptjs</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Developers;
