import React from 'react';

const Hero = () => {
  return (
    <section className="px-6 py-16 md:py-24">
      <div className="max-w-4xl mx-auto text-center">
        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
          <span className="text-gray-900">You Dream, </span>
          <span className="text-gradient">We Build</span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          Generate Websites Instantly, Customize to Perfection.
        </p>
      </div>
    </section>
  );
};

export default Hero;