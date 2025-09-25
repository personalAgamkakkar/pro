import React from 'react';
import { MapPin, GraduationCap, Target } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            About Me
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Passionate content writer with expertise in technology and mobile domains
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-left">
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Sakshi Verma</h3>
              <p className="text-lg mb-6 opacity-90">
                Website Content Writer
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 opacity-80" />
                  <span>Begu Road, Sirsa</span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <GraduationCap className="w-5 h-5 opacity-80" />
                  <span>BA (Pursuing), 12th (HBSE), 10th (HBSE)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8 animate-fade-in-right">
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <Target className="w-6 h-6 text-purple-500 mr-3" />
                <h4 className="text-xl font-semibold text-gray-800">Objective</h4>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Dedicated to creating compelling, SEO-optimized content that engages audiences and drives results. 
                Specializing in technology and mobile domain content with a focus on keyword optimization and proofreading.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <h4 className="text-xl font-semibold text-gray-800 mb-4">Core Strengths</h4>
              <div className="grid grid-cols-2 gap-4">
                {['Adaptable', 'Creative', 'Responsible', 'Strong Communication'].map((strength, index) => (
                  <div 
                    key={strength}
                    className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-3 text-center transform hover:scale-105 transition-transform duration-300"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <span className="text-purple-700 font-medium">{strength}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;