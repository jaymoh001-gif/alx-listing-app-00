import React from 'react';

interface PillProps {
  label: string;
  onClick?: () => void;
}

const Pill: React.FC<PillProps> = ({ label, onClick }) => {
  return (
    <button
      onClick={onClick}
      className='bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1 rounded-full mr-2 mb-2'
    >
      {label}
    </button>
  );
};

export default Pill;
