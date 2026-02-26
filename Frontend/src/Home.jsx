import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <p className="mb-6 text-2xl font-semibold text-gray-800">
        Welcome To Product Management System
      </p>

      <div className="flex gap-4">
        <button
          onClick={() => navigate('/Signup')}
          className="px-6 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
        >
          Sign Up
        </button>

        <button
          onClick={() => navigate('/Login')}
          className="px-6 py-2 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 transition"
        >
          Log In
        </button>
      </div>
    </div>
  );
};

export default Home;