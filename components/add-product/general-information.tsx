'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
import { ImageCarousel } from './image-carousel';

export function GeneralInformation() {
  const [quantities, setQuantities] = useState([
    { quantity: '170 GM', month: '1 Month / 1 Jar', price: '₹ 329' },
  ]);

  const addQuantity = () => {
    setQuantities([...quantities, { quantity: '', month: '', price: '' }]);
  };

  const removeQuantity = (index: number) => {
    setQuantities(quantities.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-6">General Information</h2>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Product Name<span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none">
                <option>Label</option>
              </select>
              <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Subtitle<span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none">
                <option>Label</option>
              </select>
              <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Select Quantity<span className="text-red-500">*</span>
            </label>
            <div className="space-y-3">
              {quantities.map((item, index) => (
                <div key={index} className="flex gap-4 items-end">
                  <div className="flex-1">
                    <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none">
                      <option>Label</option>
                    </select>
                  </div>
                  <div className="flex-1 bg-green-50 px-4 py-2.5 rounded-lg border border-green-200 text-sm font-medium text-gray-700">
                    {item.quantity}
                  </div>
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="Label"
                      defaultValue={item.month}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                    />
                  </div>
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="Label"
                      defaultValue={item.price}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                    />
                  </div>
                  {quantities.length > 1 && (
                    <button
                      onClick={() => removeQuantity(index)}
                      className="p-2 hover:bg-red-50 rounded-lg transition-colors text-red-500"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
              {quantities.length === 1 && (
                <button
                  onClick={addQuantity}
                  className="flex items-center gap-2 text-green-700 font-medium text-sm mt-2 hover:text-green-800"
                >
                  <Plus className="w-4 h-4" />
                  Add More
                </button>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Product Description<span className="text-red-500">*</span>
            </label>
            <textarea
              rows={4}
              placeholder="description. Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been."
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm resize-none"
              defaultValue="description. Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Product Image<span className="text-red-500">*</span>
            </label>
            <ImageCarousel />
          </div>
        </div>
      </div>
    </div>
  );
}
