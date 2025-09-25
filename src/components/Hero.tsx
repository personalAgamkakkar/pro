import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Rainbow Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-500 via-red-500 via-orange-500 via-yellow-500 via-green-500 via-blue-500 to-indigo-600 animate-gradient-shift"></div>
      
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/20"></div>
      
      {/* Animated shapes */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full animate-float-slow"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-white/15 rounded-full animate-float-medium"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-white/5 rounded-full animate-float-fast"></div>
        <div className="absolute bottom-20 right-20 w-28 h-28 bg-white/10 rounded-full animate-float-slow"></div>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in-up">
          Welcome to
        </h1>
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 animate-fade-in-up animation-delay-300">
          Sakshi Verma
        </h2>
        <h3 className="text-xl sm:text-2xl md:text-3xl text-white/90 mb-12 animate-fade-in-up animation-delay-600">
          Profile & Portfolio
        </h3>
        
        <div className="animate-fade-in-up animation-delay-900">
          <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            Professional Website Content Writer specializing in technology and mobile content, SEO optimization, and creative copywriting.
          </p>
          
          <button
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold hover:bg-white/30 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
          >
            Discover My Work
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div 
          className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center cursor-pointer hover:border-white/70 transition-colors duration-300"
          onClick={() => {
            const sections = ['contact', 'experience', 'skills', 'about'];
            let currentSection = 0;
            
            const scrollToNextSection = () => {
              if (currentSection < sections.length) {
                const element = document.getElementById(sections[currentSection]);
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  currentSection++;
                  setTimeout(scrollToNextSection, 2000); // 2 second delay between sections
                }
              }
            };
            
            scrollToNextSection();
          }}
        >
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;