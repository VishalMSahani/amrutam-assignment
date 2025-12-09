'use client';

import { useState } from 'react';
import { MoreVertical, Edit } from 'lucide-react';

type Product = {
  id: string;
  name: string;
  description: string;
  status: string;
  image: string;
};

type ProductDetailsCardProps = {
  product: Product;
  onEdit?: (product: Product) => void;
  onStatusChange?: (product: Product, status: string) => void;
};

export function ProductDetailsCard({ product, onEdit, onStatusChange }: ProductDetailsCardProps) {
  const [showDropdown, setShowDropdown] = useState(false);

  const handleEdit = () => {
    setShowDropdown(false);
    onEdit?.(product);
  };

  const handleInactive = () => {
    setShowDropdown(false);
    onStatusChange?.(product, 'Inactive');
  };

  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-start justify-between">
        <h2 className="text-lg font-semibold text-foreground">Product Details</h2>
        <div className="relative">
          <button 
            className="rounded-lg p-2 transition-colors hover:bg-muted"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <MoreVertical className="h-5 w-5 text-muted-foreground" />
          </button>
          
          {showDropdown && (
            <>
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setShowDropdown(false)}
              />
              <div className="absolute right-0 top-full z-20 mt-2 w-40 rounded-lg border border-border bg-white shadow-lg">
                <button
                  onClick={handleEdit}
                  className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-foreground transition-colors hover:bg-muted"
                >
                  <Edit className="h-4 w-4" />
                  Edit
                </button>
                <button
                  onClick={handleInactive}
                  className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-destructive transition-colors hover:bg-muted"
                >
                  Inactive
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      
      <div className="flex items-start justify-between">
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-muted-foreground">Product :</span>
            <div className="flex items-center gap-2">
              <img
                src={product.image}
                alt={product.name}
                className="h-6 w-6 rounded-full object-cover"
              />
              <span className="text-sm font-medium text-foreground">{product.name}</span>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-sm font-medium text-muted-foreground">Description :</span>
            <p className="text-sm text-foreground">{product.description}</p>
          </div>
        </div>
        <div className="ml-6 text-right flex justify-center items-center gap-3 ">
          <div className="text-xs text-muted-foreground">Status:</div>
          <div className={`items-center  text-sm ${
            product.status === 'Active' 
              ? 'text-primary' 
              : 'text-destructive'
          }`}>
            {product.status}
          </div>
        </div>
      </div>
    </div>
  );
}
