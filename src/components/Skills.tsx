import React from 'react';
import { Pen, Search, CreditCard as Edit, BookOpen, Smartphone } from 'lucide-react';

const Skills: React.FC = () => {
  const skills = [
    {
      name: 'Content Writing',
      icon: Pen,
      level: 95,
      description: 'Creating engaging and compelling content for various platforms'
    },
    {
      name: 'SEO Optimization',
      icon: Search,
      level: 90,
      description: 'Keyword research and optimization for better search visibility'
    },
    {
      name: 'Copyediting',
      icon: Edit,
      level: 88,
      description: 'Proofreading and editing content for clarity and accuracy'
    },
    {
      name: 'Research',
      icon: BookOpen,
      level: 92,
      description: 'In-depth research for accurate and informative content'
    },
    {
      name: 'Mobile-Tech Writing',
      icon: Smartphone,
      level: 87,
      description: 'Specialized content for mobile and technology domains'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Skills & Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Professional competencies developed through hands-on experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="flex items-center mb-4">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-3 mr-4">
                  <skill.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">{skill.name}</h3>
              </div>
              
              <p className="text-gray-600 mb-4 text-sm">
                {skill.description}
              </p>
              
              <div className="relative">
                <div className="bg-gray-200 rounded-full h-3 mb-2">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full h-3 transition-all duration-1000 ease-out skill-bar"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-700">{skill.level}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;