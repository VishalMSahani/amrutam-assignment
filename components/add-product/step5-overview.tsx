'use client';

import { useState } from 'react';
import { Smartphone, Monitor } from 'lucide-react';
import Image from 'next/image';

type OverviewProps = {
  productData: any;
};

export function Overview({ productData }: OverviewProps) {
  const [viewMode, setViewMode] = useState<'mobile' | 'desktop'>('desktop');

  const { step1, step2, step3, step4 } = productData;

  // Get ingredient names from IDs
  const getIngredientName = (id: string) => {
    const ingredients = [
      { id: '1', name: 'Bhringraj', image: '/ingredient/1.png' },
      { id: '2', name: 'Sariva', image: '/ingredient/2.png' },
      { id: '3', name: 'Gudahal', image: '/ingredient/3.png' },
      { id: '4', name: 'Jatamansi', image: '/ingredient/4.png' },
    ];
    return ingredients.find(i => i.id === id);
  };

  const PreviewContent = () => (
    <div className="rounded-2xl bg-white p-8 shadow-sm">
      <div className={`grid gap-8 ${viewMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-12'}`}>
        {/* Product Image */}
        <div className={viewMode === 'mobile' ? '' : 'col-span-4'}>
          {step1.images[0] && (
            <img
              src={step1.images[0]}
              alt="Product"
              className="w-full rounded-xl object-cover"
            />
          )}
        </div>

        {/* All Details */}
        <div className={`space-y-6 ${viewMode === 'mobile' ? '' : 'col-span-8'}`}>
          {/* Product Title and Price */}
          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-foreground">
              {step1.productName || 'Amrutam Amla Churna | Ayurvedic Anti-Oxidant'}
            </h2>
            <div className="text-3xl font-bold text-foreground">
              ₹ {step1.quantities[0]?.price || '2820.00'}
            </div>
          </div>

          {/* Quantity Options */}
          {step1.quantities.length > 0 && (
            <div className="flex gap-3">
              {step1.quantities.map((qty: any, idx: number) => (
                <div
                  key={idx}
                  className="rounded-lg border border-border bg-secondary/30 px-4 py-3 text-center"
                >
                  <div className="text-sm font-semibold text-foreground">{qty.quantity}</div>
                  <div className="text-xs text-muted-foreground">{qty.duration}</div>
                  <div className="text-sm font-bold text-foreground">₹ {qty.price}</div>
                </div>
              ))}
            </div>
          )}

          {/* Description */}
          {step1.description && (
            <p className="text-sm text-muted-foreground leading-relaxed">
              {step1.description}
            </p>
          )}

          {/* Primary Benefits */}
          {step2.primaryBenefits.length > 0 && step2.primaryBenefits.some((b: any) => b.text) && (
            <div>
              <h3 className="mb-3 text-lg font-semibold text-foreground">Primary Benefits</h3>
              <div className="space-y-2">
                {step2.primaryBenefits.filter((b: any) => b.text).map((benefit: any) => (
                  <div key={benefit.id} className="flex items-start gap-2">
                    <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center">
                      <Image src="/icons/primary-benf.svg" alt="" width={20} height={20} className="h-5 w-5" />
                    </div>
                    <p className="text-sm text-foreground">{benefit.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Secondary Benefits */}
          {step2.secondaryBenefits.length > 0 && step2.secondaryBenefits.some((b: any) => b.text) && (
            <div>
              <h3 className="mb-4 text-lg font-semibold text-foreground">Secondary Benefits</h3>
              <div className="grid grid-cols-3 gap-6">
                {step2.secondaryBenefits.filter((b: any) => b.text).map((benefit: any) => (
                  <div key={benefit.id} className="text-center">
                    <div className="mb-2 flex justify-center">
                      {benefit.icon ? (
                        <Image src={benefit.icon} alt="" width={48} height={48} className="h-12 w-12 object-contain" />
                      ) : (
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                          <span className="text-xl">❓</span>
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-foreground leading-snug">{benefit.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Dosage */}
          {step3.dosage.length > 0 && step3.dosage.some((d: any) => d.text) && (
            <div>
              <h3 className="mb-3 text-lg font-semibold text-foreground">Dosage</h3>
              <div className="space-y-2">
                {step3.dosage.filter((d: any) => d.text).map((item: any) => (
                  <div key={item.id} className="flex items-center gap-3">
                    {item.icon && <span className="text-xl">{item.icon}</span>}
                    <p className="text-sm text-foreground">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Usage */}
          {step3.usage.length > 0 && step3.usage.some((u: any) => u.text1 || u.text2) && (
            <div>
              <h3 className="mb-3 text-lg font-semibold text-foreground">Usage</h3>
              <div className="space-y-2">
                {step3.usage.filter((u: any) => u.text1 || u.text2).map((item: any) => (
                  <div key={item.id} className="flex items-center gap-3">
                    {item.icon && <span className="text-xl">{item.icon}</span>}
                    <p className="text-sm text-foreground">
                      {item.text1 && <span className="font-medium">{item.text1}</span>}
                      {item.text1 && item.text2 && <span className="text-muted-foreground"> | </span>}
                      {item.text2 && <span>{item.text2}</span>}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Primary Ingredients */}
          {step3.primaryIngredients.length > 0 && (
            <div>
              <h3 className="mb-4 text-lg font-semibold text-foreground">Primary Ingredients</h3>
              <div className="grid grid-cols-2 gap-4">
                {step3.primaryIngredients.map((id: string) => {
                  const ingredient = getIngredientName(id);
                  if (!ingredient) return null;
                  return (
                    <div key={id} className="rounded-lg border border-border p-4 text-center">
                      <div className="mb-2 flex justify-center">
                        <img src={ingredient.image} alt={ingredient.name} className="h-20 w-20 object-contain" />
                      </div>
                      <p className="text-sm font-medium text-foreground">{ingredient.name}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Duration */}
          {step3.duration.length > 0 && step3.duration.some((d: any) => d.text) && (
            <div>
              <h3 className="mb-3 text-lg font-semibold text-foreground">Duration</h3>
              <div className="space-y-2">
                {step3.duration.filter((d: any) => d.text).map((item: any) => (
                  <div key={item.id} className="flex items-center gap-3">
                    {item.icon && <span className="text-xl">{item.icon}</span>}
                    <p className="text-sm text-foreground">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* View Mode Toggle */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={() => setViewMode('mobile')}
          className={`flex items-center gap-2 rounded-lg border px-6 py-3 transition-colors ${
            viewMode === 'mobile'
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-border bg-background text-foreground hover:bg-muted'
          }`}
        >
          <Smartphone className="h-5 w-5" />
          <span className="text-sm font-medium">Mobile View</span>
        </button>
        <button
          onClick={() => setViewMode('desktop')}
          className={`flex items-center gap-2 rounded-lg border px-6 py-3 transition-colors ${
            viewMode === 'desktop'
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-border bg-background text-foreground hover:bg-muted'
          }`}
        >
          <Monitor className="h-5 w-5" />
          <span className="text-sm font-medium">Desktop View</span>
        </button>
      </div>

      {/* Preview Container */}
      <div className="flex justify-center">
        <div
          className={`transition-all duration-300 ${
            viewMode === 'mobile' ? 'w-full max-w-md' : 'w-full'
          }`}
        >
          <PreviewContent />
        </div>
      </div>
    </div>
  );
}
