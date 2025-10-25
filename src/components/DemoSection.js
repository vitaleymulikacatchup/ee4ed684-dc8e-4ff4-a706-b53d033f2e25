import React from 'react';
import { Plus } from 'lucide-react';

const DemoSection = () => {
  return (
    <section className="px-6 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Demo Card */}
        <div className="glassmorphism rounded-2xl p-8 shadow-xl">
          {/* Demo Description */}
          <p className="text-gray-700 mb-8 text-center md:text-left">
            Build a sleek, glassmorphic Apple-style site using these 2 images for the navigation bar button.
          </p>
          
          {/* Reference Images */}
          <div className="flex flex-col md:flex-row gap-8 mb-8">
            {/* Nav Reference */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-6 h-6 bg-gray-900 rounded-md flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-sm"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Nav Reference</h3>
                  <p className="text-sm text-gray-500">Translucent navigation header</p>
                </div>
              </div>
            </div>
            
            {/* Button Reference */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-6 h-6 bg-webild-purple rounded-md flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Button Reference</h3>
                  <p className="text-sm text-gray-500">Frosted blur effect sample</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex gap-3">
              <button className="button-secondary flex items-center gap-2">
                <span className="text-sm">🔗</span>
                Clone
              </button>
              <button className="button-secondary flex items-center gap-2">
                <span className="text-sm">📋</span>
                Plan
              </button>
            </div>
            
            <div className="flex items-center gap-3">
              <button className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors duration-200">
                <Plus className="w-5 h-5 text-gray-600" />
              </button>
              <button className="w-10 h-10 bg-webild-purple hover:bg-webild-blue rounded-lg flex items-center justify-center transition-colors duration-200">
                <span className="text-white font-bold">→</span>
              </button>
            </div>
          </div>
        </div>
        
        {/* CTA Button */}
        <div className="text-center mt-12">
          <button className="button-primary text-lg px-8 py-4">
            Get Early Access
          </button>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;