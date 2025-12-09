'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import { DynamicTextField, AddButton } from './common-fields';

type Benefit = {
  id: string;
  text: string;
};

type SecondaryBenefit = {
  id: string;
  icon?: string;
  text: string;
};

type Step2Data = {
  primaryBenefits: Benefit[];
  secondaryBenefits: SecondaryBenefit[];
};

type BenefitsProps = {
  data: Step2Data;
  onChange: (data: Step2Data) => void;
};

const SECONDARY_ICONS = [
  '/icons/sec-benf/1.svg',
  '/icons/sec-benf/2.svg',
  '/icons/sec-benf/3.svg'
];

export function Benefits({ data, onChange }: BenefitsProps) {
  const [showIconPicker, setShowIconPicker] = useState<string | null>(null);
  const addPrimaryBenefit = () => {
    onChange({
      ...data,
      primaryBenefits: [...data.primaryBenefits, { id: Date.now().toString(), text: '' }]
    });
  };

  const removePrimaryBenefit = (id: string) => {
    onChange({
      ...data,
      primaryBenefits: data.primaryBenefits.filter(b => b.id !== id)
    });
  };

  const updatePrimaryBenefit = (id: string, text: string) => {
    onChange({
      ...data,
      primaryBenefits: data.primaryBenefits.map(b => b.id === id ? { ...b, text } : b)
    });
  };

  const addSecondaryBenefit = () => {
    onChange({
      ...data,
      secondaryBenefits: [...data.secondaryBenefits, { id: Date.now().toString(), text: '' }]
    });
  };

  const removeSecondaryBenefit = (id: string) => {
    onChange({
      ...data,
      secondaryBenefits: data.secondaryBenefits.filter(b => b.id !== id)
    });
  };

  const updateSecondaryBenefit = (id: string, text: string) => {
    onChange({
      ...data,
      secondaryBenefits: data.secondaryBenefits.map(b => b.id === id ? { ...b, text } : b)
    });
  };

  const handleIconSelect = (id: string, iconUrl: string) => {
    onChange({
      ...data,
      secondaryBenefits: data.secondaryBenefits.map(b => b.id === id ? { ...b, icon: iconUrl } : b)
    });
    setShowIconPicker(null);
  };

  return (
    <div className="space-y-8">
      {/* Primary Benefits */}
      <div>
        <h3 className="mb-4 text-lg font-semibold text-foreground">Primary Benefits</h3>
        <div className="space-y-3">
          {data.primaryBenefits.map((benefit, index) => (
            <DynamicTextField
              key={benefit.id}
              value={benefit.text}
              onChange={(text) => updatePrimaryBenefit(benefit.id, text)}
              onRemove={() => removePrimaryBenefit(benefit.id)}
              placeholder="e.g., Helps reduce hair fall and promotes healthy hair growth"
              showRemove={data.primaryBenefits.length > 1}
            />
          ))}
          <AddButton onClick={addPrimaryBenefit} label="Add Another Benefit" />
        </div>
      </div>

      {/* Secondary Benefits */}
      <div>
        <h3 className="mb-4 text-lg font-semibold text-foreground">Secondary Benefits</h3>
        <div className="space-y-3">
          {data.secondaryBenefits.map((benefit, index) => (
            <div key={benefit.id} className="flex items-center gap-3">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowIconPicker(showIconPicker === benefit.id ? null : benefit.id)}
                  className="flex h-12 w-24 flex-shrink-0 items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {benefit.icon ? (
                    <Image src={benefit.icon} alt="Icon" width={32} height={32} className="h-8 w-8 object-contain" />
                  ) : (
                    'Add Icon'
                  )}
                </button>
                
                {/* Icon Picker Dropdown */}
                {showIconPicker === benefit.id && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setShowIconPicker(null)}
                    />
                    <div className="absolute left-0 top-14 z-20 rounded-lg border border-border bg-white p-3 shadow-lg">
                      <div className="grid grid-cols-3 gap-2">
                        {SECONDARY_ICONS.map((iconPath) => (
                          <button
                            key={iconPath}
                            type="button"
                            onClick={() => handleIconSelect(benefit.id, iconPath)}
                            className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-background transition-colors hover:border-primary hover:bg-primary/5"
                          >
                            <Image src={iconPath} alt="Icon" width={32} height={32} className="h-8 w-8 object-contain" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
              <input
                type="text"
                value={benefit.text}
                onChange={(e) => updateSecondaryBenefit(benefit.id, e.target.value)}
                placeholder="e.g., Nourishes scalp and strengthens hair roots naturally"
                className="flex-1 rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              {data.secondaryBenefits.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeSecondaryBenefit(benefit.id)}
                  className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>
          ))}
          <AddButton onClick={addSecondaryBenefit} label="Add Another Benefit" />
        </div>
      </div>
    </div>
  );
}
