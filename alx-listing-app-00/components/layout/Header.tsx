import React from 'react';

const Header: React.FC = () => {
  return (
    <header className='bg-gray-100 p-4'>
      <div className='container mx-auto flex justify-between items-center'>
        <h1 className='text-xl font-bold'>ALX Listing</h1>
        <nav>
          <button className='mr-2'>Sign In</button>
          <button>Sign Up</button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
