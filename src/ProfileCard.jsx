import React from 'react';
import TabbedContent from './TabbedContent';
import ImageGallery from './ImageGallery';
import { HelpCircle } from 'lucide-react'; 

const ProfileCard = () => {
  return (
    
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-8">
      
      
      <div className="w-full max-w-2xl bg-gray-800 rounded-2xl shadow-2xl p-6 space-y-8">
        {/* The Main Dark Figma Card/Design */}
        <div className="bg-gray-700/50 rounded-xl p-4">
          <h2 className="text-xl font-semibold text-gray-200">Profile Information</h2>
          {/* Add more profile details here */}
        </div>
        {/* Top Info Section (Tabbed Content) */}
        <div className="bg-gray-700/50 rounded-xl pt-1 pr-1 pb-4">
            <div className="flex justify-end p-2 text-gray-400">
                {/* Question Mark Icon */}
                <HelpCircle size={20} /> 
            </div>
            <TabbedContent />
        </div>
        
        {/* Gallery Section */}
        <div className="bg-gray-700/50 rounded-xl pt-1 pr-1 pb-4">
            <div className="flex justify-end p-2 text-gray-400">
                {/* Question Mark Icon */}
                <HelpCircle size={20} />
            </div>
            <ImageGallery />
        </div>
        
      </div>
    </div>
  );
};

export default ProfileCard;