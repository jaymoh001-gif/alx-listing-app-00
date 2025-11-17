import React from 'react';

export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col items-center justify-center p-6">
      {/* Hero Section */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4">Find your favorite place here!</h1>
        <p className="text-lg text-gray-600">
          The best prices for over 2 million properties worldwide.
        </p>
      </div>
    </div>
  );
}
