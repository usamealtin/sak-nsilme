import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';

const Account = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <section className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8">
          <div className="flex items-center justify-between gap-6 flex-wrap">
            <div>
              <p className="text-sm uppercase tracking-wide text-indigo-600 font-semibold">Account</p>
              <h1 className="text-3xl font-extrabold text-gray-900 mt-1">Welcome, {user?.name || 'Learner'}!</h1>
              <p className="text-gray-500 mt-2">Manage your profile details and jump back into learning.</p>
            </div>
            <Link
              to="/dashboard"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-lg shadow-sm transition-colors"
            >
              Go to Dashboard
            </Link>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Profile Information</h2>
            <dl className="space-y-4">
              <div>
                <dt className="text-sm text-gray-500">Full Name</dt>
                <dd className="text-base font-semibold text-gray-900">{user?.name || 'Not provided'}</dd>
              </div>
              <div>
                <dt className="text-sm text-gray-500">Email Address</dt>
                <dd className="text-base font-semibold text-gray-900">{user?.email || 'Not provided'}</dd>
              </div>
            </dl>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link
                to="/lesson"
                className="block w-full text-center bg-gray-900 hover:bg-gray-800 text-white font-semibold py-2.5 rounded-lg transition-colors"
              >
                Continue Lesson
              </Link>
              <Link
                to="/quiz"
                className="block w-full text-center bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-2.5 rounded-lg transition-colors"
              >
                Practice Quiz
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Account;
