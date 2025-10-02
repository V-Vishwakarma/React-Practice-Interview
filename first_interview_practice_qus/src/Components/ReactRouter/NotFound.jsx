// import React from 'react'

// const NotFound = () => {
//     return (
//         <div>NotFound</div>
//     )
// }

// export default NotFound

import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
            <div className="max-w-md w-full text-center">
                {/* Animated 404 Number */}
                <div className="mb-8">
                    <h1 className="text-9xl font-bold text-gray-800 relative">
                        4
                        <span className="text-indigo-600 animate-pulse">0</span>
                        4
                    </h1>
                </div>

                {/* Message */}
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">
                        Oops! Page Not Found
                    </h2>
                    <p className="text-gray-600 text-lg">
                        The page you're looking for seems to have wandered off into the digital void.
                    </p>
                </div>

                {/* Illustration/SVG */}
                <div className="mb-8">
                    <svg
                        className="w-64 h-64 mx-auto text-indigo-400"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    >
                        <path
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        to="/"
                        className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold 
                       hover:bg-indigo-700 transition-colors duration-200 
                       shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                    >
                        Go Home
                    </Link>
                    <button
                        onClick={() => window.history.back()}
                        className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold 
                       hover:border-indigo-400 hover:text-indigo-600 transition-all duration-200"
                    >
                        Go Back
                    </button>
                </div>

                {/* Additional Help */}
                <div className="mt-8">
                    <p className="text-gray-500 text-sm">
                        Need help?{' '}
                        <a
                            href="/contact"
                            className="text-indigo-600 hover:text-indigo-800 underline"
                        >
                            Contact support
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default NotFound;