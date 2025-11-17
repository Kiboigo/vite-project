import { useState } from 'react';

export default function About() {
  const [showDetails, setShowDetails] = useState(false);

  const handleToggleDetails = () => {
    setShowDetails(!showDetails);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white">About Us</h1>
      <p className="text-xl text-gray-700 dark:text-gray-300">
        This is a modern React application built with Vite, TypeScript, and Tailwind CSS.
      </p>

      <button
        onClick={handleToggleDetails}
        className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
      >
        {showDetails ? 'Hide Details' : 'Show Details'}
      </button>

      {showDetails && (
        <div className="p-6 bg-blue-50 dark:bg-gray-800 rounded-lg border-l-4 border-blue-600">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Project Features
          </h2>
          <ul className="space-y-2 text-gray-700 dark:text-gray-300">
            <li className="flex items-center">
              <span className="text-blue-600 mr-2">✓</span> React Router for navigation
            </li>
            <li className="flex items-center">
              <span className="text-blue-600 mr-2">✓</span> Context API for theme switching
            </li>
            <li className="flex items-center">
              <span className="text-blue-600 mr-2">✓</span> React Hooks (useState, useEffect)
            </li>
            <li className="flex items-center">
              <span className="text-blue-600 mr-2">✓</span> Event handling
            </li>
            <li className="flex items-center">
              <span className="text-blue-600 mr-2">✓</span> Tailwind CSS for styling
            </li>
            <li className="flex items-center">
              <span className="text-blue-600 mr-2">✓</span> List rendering with keys
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
