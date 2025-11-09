
import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-light dark:bg-dark text-center">
      <h1 className="text-6xl font-bold text-primary">404</h1>
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-4">Page Not Found</h2>
      <p className="text-gray-500 dark:text-gray-400 mt-2">Sorry, the page you are looking for does not exist.</p>
      <Link 
        to="/" 
        className="mt-6 bg-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-indigo-700 transition duration-300"
      >
        Go to Dashboard
      </Link>
    </div>
  );
};

export default NotFoundPage;
