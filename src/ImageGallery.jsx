import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react'; 


const dummyImages = [
  'src/assets/images.jpg', 
  'src/assets/images.jpg', 
  'src/assets/images.jpg', 
  'src/assets/images.jpg', 
  'src/assets/images.jpg',
];

const ImageGallery = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const prevImage = () => {
    
    setCurrentImageIndex((prev) => (prev - 1 + dummyImages.length) % dummyImages.length);
  };

  const nextImage = () => {
    
    setCurrentImageIndex((prev) => (prev + 1) % dummyImages.length);
  };

  
  const visibleImages = [
    dummyImages[currentImageIndex],
    dummyImages[(currentImageIndex + 1) % dummyImages.length],
    dummyImages[(currentImageIndex + 2) % dummyImages.length],
  ];

  return (
    <div className="p-4 mt-6">
      {/* Header and Controls (No change here) */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-200">Gallery</h3>
        <div className="flex items-center space-x-3">
          <button className="flex items-center text-sm font-medium bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 p-2 rounded-lg transition-colors">
            + ADD IMAGE
          </button>
          <div className="flex space-x-2">
            <button onClick={prevImage} className="p-2 rounded-full bg-gray-700 text-gray-400 hover:bg-gray-600 transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button onClick={nextImage} className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-500 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Image Display Area */}
      <div className="flex space-x-4">
        {visibleImages.map((src, index) => (
          <div
            key={index}
            className={`
              w-1/3 aspect-square rounded-xl overflow-hidden shadow-lg border-2 border-transparent
              ${index === 1 ? 'border-blue-400 scale-[1.1] z-10 transition-transform duration-300' : ''}
            `}>
            <img
              src={src}
              alt={`Gallery item ${currentImageIndex + index + 1}`}
              className="w-full h-full object-cover grayscale"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;