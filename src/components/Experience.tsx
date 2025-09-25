import React from 'react';
import { Calendar, MapPin, CheckCircle } from 'lucide-react';

const Experience: React.FC = () => {
  const responsibilities = [
    'Created engaging content for technology and mobile domains',
    'Developed SEO-optimized blog posts and articles',
    'Conducted keyword research and optimization',
    'Performed comprehensive proofreading and editing',
    'Maintained content quality and consistency standards'
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-pink-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Professional Experience
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Building expertise through hands-on content creation and optimization
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden animate-fade-in-up">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white">
              <h3 className="text-2xl font-bold mb-2">Content Writer</h3>
              <div className="flex flex-wrap gap-4 text-purple-100">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>January 2023 - June 2023</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>Technology/Mobile Domain</span>
                </div>
              </div>
            </div>
            
            <div className="p-8">
              <h4 className="text-xl font-semibold text-gray-800 mb-6">Key Responsibilities & Achievements</h4>
              
              <div className="space-y-4">
                {responsibilities.map((responsibility, index) => (
                  <div 
                    key={index}
                    className="flex items-start space-x-3 animate-fade-in-left"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700">{responsibility}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                <h5 className="text-lg font-semibold text-gray-800 mb-3">Experience Highlights</h5>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">6+</div>
                    <div className="text-sm text-gray-600">Months Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pink-600">100+</div>
                    <div className="text-sm text-gray-600">Content Pieces</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;