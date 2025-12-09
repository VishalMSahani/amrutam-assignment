'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Upload } from 'lucide-react';

export function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    'https://images.pexels.com/photos/3621613/pexels-photo-3621613.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/3970669/pexels-photo-3970669.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/3962280/pexels-photo-3962280.jpeg?auto=compress&cs=tinysrgb&w=400',
  ];

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="space-y-4">
      <div className="relative bg-gray-50 rounded-lg overflow-hidden">
        <div className="aspect-square flex items-center justify-center relative group">
          <img
            src={images[currentIndex]}
            alt={`Product image ${currentIndex + 1}`}
            className="w-full h-full object-cover"
          />

          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 transition-all opacity-0 group-hover:opacity-100"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 transition-all opacity-0 group-hover:opacity-100"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>

      <div className="flex gap-2 justify-center">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === currentIndex ? 'bg-green-600' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>

      <div className="border-2 border-dashed border-green-200 rounded-lg bg-green-50 p-12 text-center">
        <div className="flex flex-col items-center gap-3">
          <Upload className="w-10 h-10 text-green-700" />
          <div className="text-sm text-gray-700">
            <p className="font-medium">Drag and drop</p>
            <p className="text-gray-600">or</p>
          </div>
          <button className="px-6 py-2 bg-green-700 text-white font-medium rounded-lg hover:bg-green-800 transition-colors text-sm">
            Browse
          </button>
        </div>
      </div>
    </div>
  );
}
