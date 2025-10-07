
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col justify-center items-center py-20">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-gray-900"></div>
      <p className="mt-4 text-lg text-gray-700 font-semibold">Generating the Latest News...</p>
    </div>
  );
};

export default LoadingSpinner;
