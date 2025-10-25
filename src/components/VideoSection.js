import React from 'react';

const VideoSection = () => {
  return (
    <section className="px-6 py-16">
      <div className="max-w-2xl mx-auto text-center">
        {/* Video Thumbnail */}
        <div className="relative inline-block">
          <div className="w-64 h-16 bg-gradient-to-r from-amber-400 to-orange-500 rounded-xl shadow-lg flex items-center justify-center cursor-pointer hover:shadow-xl transition-shadow duration-200">
            {/* Play Button */}
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-3">
              <div className="w-0 h-0 border-l-[6px] border-l-gray-800 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent ml-1"></div>
            </div>
            <span className="text-white font-semibold">Watch Showreel</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;