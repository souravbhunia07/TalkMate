import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <main className="w-full min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-6">
      <div className="max-w-5xl w-full flex flex-col md:flex-row items-center justify-between gap-10 py-12">
        {/* Left Section */}
        <div className="flex-1">
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-6">
            Welcome to <span className="text-blue-600">TalkMate</span>
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
            Your personal English fluency coach. Practice speaking, improve pronunciation, and gain confidence with real-time feedback. Perfect for learners at any level.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/register"
              className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-center"
            >
              Get Started
            </Link>
            <Link
              to="/features"
              className="px-6 py-3 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-600 hover:text-white text-center"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Right Section - Illustration / Image */}
        <div className="flex-1 flex justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="TalkMate Illustration"
            className="w-72 h-72 md:w-96 md:h-96 object-contain drop-shadow-lg"
          />
        </div>
      </div>
    </main>
  );
};

export default Home;
