import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="flex items-center justify-center space-x-2 text-gray-300">
            <span>© 2025 Sakshi Verma | All Rights Reserved</span>
            <Heart className="w-4 h-4 text-red-400 animate-pulse" />
          </p>
          <p className="mt-2 text-sm text-gray-400">
            Professional Website Content Writer
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;