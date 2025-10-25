import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import DemoSection from './components/DemoSection';
import VideoSection from './components/VideoSection';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <Header />
      <main>
        <Hero />
        <DemoSection />
        <VideoSection />
      </main>
    </div>
  );
}

export default App;