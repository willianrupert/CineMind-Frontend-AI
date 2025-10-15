import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex justify-center items-center p-8">
      <div className="w-16 h-16 border-4 border-t-4 border-gray-600 border-t-[#D93F6E] rounded-full animate-spin"></div>
    </div>
  );
};

export default Loader;
