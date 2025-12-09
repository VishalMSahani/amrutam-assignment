'use client';

import { useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { AddButton } from './common-fields';

type DosageItem = {
  id: string;
  icon?: string;
  text: string;
};

type UsageItem = {
  id: string;
  icon?: string;
  text1: string;
  text2: string;
};

type IngredientOption = {
  id: string;
  name: string;
  image: string;
};

type Step3Data = {
  dosage: DosageItem[];
  usage: UsageItem[];
  primaryIngredients: string[];
  allIngredients: string[];
  duration: DosageItem[];
  availableIngredients: IngredientOption[];
};

type PropertiesProps = {
  data: Step3Data;
  onChange: (data: Step3Data) => void;
};

// Emoji icons for dosage, usage, and duration
const EMOJI_ICONS = ['🔄', '⏰', '🧴', '💊', '🌿', '💆', '🍃', '✨', '🌸'];

// Dummy ingredient data
const DUMMY_INGREDIENTS: IngredientOption[] = [
  { id: '1', name: 'Bhringraj', image: '/ingredient/1.png' },
  { id: '2', name: 'Sariva', image: '/ingredient/2.png' },
  { id: '3', name: 'Gudahal', image: '/ingredient/3.png' },
  { id: '4', name: 'Jatamansi', image: '/ingredient/4.png' },
  { id: '5', name: 'Ashwagandha', image: '/ingredient/1.png' },
  { id: '6', name: 'Brahmi', image: '/ingredient/2.png' },
  { id: '7', name: 'Neem', image: '/ingredient/3.png' },
  { id: '8', name: 'Tulsi', image: '/ingredient/4.png' },
  { id: '9', name: 'Amla', image: '/ingredient/1.png' },
  { id: '10', name: 'Haritaki', image: '/ingredient/2.png' },
];

export function Properties({ data, onChange }: PropertiesProps) {
  const [primarySearchTerm, setPrimarySearchTerm] = useState('');
  const [allSearchTerm, setAllSearchTerm] = useState('');
  const [showPrimaryDropdown, setShowPrimaryDropdown] = useState(false);
  const [showAllDropdown, setShowAllDropdown] = useState(false);
  const [showDosageIconPicker, setShowDosageIconPicker] = useState<string | null>(null);
  const [showUsageIconPicker, setShowUsageIconPicker] = useState<string | null>(null);
  const [showDurationIconPicker, setShowDurationIconPicker] = useState<string | null>(null);

  // Dosage handlers
  const addDosage = () => {
    onChange({
      ...data,
      dosage: [...data.dosage, { id: Date.now().toString(), text: '' }]
    });
  };

  const removeDosage = (id: string) => {
    onChange({
      ...data,
      dosage: data.dosage.filter(d => d.id !== id)
    });
  };

  const updateDosage = (id: string, text: string) => {
    onChange({
      ...data,
      dosage: data.dosage.map(d => d.id === id ? { ...d, text } : d)
    });
  };

  const handleDosageIconSelect = (id: string, icon: string) => {
    onChange({
      ...data,
      dosage: data.dosage.map(d => d.id === id ? { ...d, icon } : d)
    });
    setShowDosageIconPicker(null);
  };

  // Usage handlers
  const addUsage = () => {
    onChange({
      ...data,
      usage: [...data.usage, { id: Date.now().toString(), text1: '', text2: '' }]
    });
  };

  const removeUsage = (id: string) => {
    onChange({
      ...data,
      usage: data.usage.filter(u => u.id !== id)
    });
  };

  const updateUsage = (id: string, field: 'text1' | 'text2' | 'icon', value: string) => {
    onChange({
      ...data,
      usage: data.usage.map(u => u.id === id ? { ...u, [field]: value } : u)
    });
  };

  const handleUsageIconSelect = (id: string, icon: string) => {
    updateUsage(id, 'icon', icon);
    setShowUsageIconPicker(null);
  };

  // Duration handlers
  const addDuration = () => {
    onChange({
      ...data,
      duration: [...data.duration, { id: Date.now().toString(), text: '' }]
    });
  };

  const removeDuration = (id: string) => {
    onChange({
      ...data,
      duration: data.duration.filter(d => d.id !== id)
    });
  };

  const updateDuration = (id: string, text: string) => {
    onChange({
      ...data,
      duration: data.duration.map(d => d.id === id ? { ...d, text } : d)
    });
  };

  const handleDurationIconSelect = (id: string, icon: string) => {
    onChange({
      ...data,
      duration: data.duration.map(d => d.id === id ? { ...d, icon } : d)
    });
    setShowDurationIconPicker(null);
  };

  // Ingredient handlers
  const addPrimaryIngredient = (ingredientId: string) => {
    if (!data.primaryIngredients.includes(ingredientId)) {
      onChange({
        ...data,
        primaryIngredients: [...data.primaryIngredients, ingredientId]
      });
    }
    setShowPrimaryDropdown(false);
    setPrimarySearchTerm('');
  };

  const addAllIngredient = (ingredientId: string) => {
    if (!data.allIngredients.includes(ingredientId)) {
      onChange({
        ...data,
        allIngredients: [...data.allIngredients, ingredientId]
      });
    }
    setShowAllDropdown(false);
    setAllSearchTerm('');
  };

  const filteredPrimaryIngredients = DUMMY_INGREDIENTS.filter(ing =>
    ing.name.toLowerCase().includes(primarySearchTerm.toLowerCase())
  );

  const filteredAllIngredients = DUMMY_INGREDIENTS.filter(ing =>
    ing.name.toLowerCase().includes(allSearchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Dosage */}
      <div>
        <h3 className="mb-4 text-lg font-semibold text-foreground">Dosage</h3>
        <div className="space-y-3">
          {data.dosage.map((item) => (
            <div key={item.id} className="flex items-center gap-3">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowDosageIconPicker(showDosageIconPicker === item.id ? null : item.id)}
                  className="flex h-12 w-24 flex-shrink-0 items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {item.icon ? (
                    <span className="text-2xl">{item.icon}</span>
                  ) : (
                    'Add Icon'
                  )}
                </button>
                
                {/* Icon Picker Dropdown */}
                {showDosageIconPicker === item.id && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setShowDosageIconPicker(null)}
                    />
                    <div className="absolute left-0 top-14 z-20 rounded-lg border border-border bg-white p-3 shadow-lg">
                      <div className="grid grid-cols-3 gap-2">
                        {EMOJI_ICONS.map((emoji) => (
                          <button
                            key={emoji}
                            type="button"
                            onClick={() => handleDosageIconSelect(item.id, emoji)}
                            className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-background text-2xl transition-colors hover:border-primary hover:bg-primary/5"
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
              <input
                type="text"
                value={item.text}
                onChange={(e) => updateDosage(item.id, e.target.value)}
                placeholder="e.g., Take 2 capsules daily with water after meals"
                className="flex-1 rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              {data.dosage.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeDosage(item.id)}
                  className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>
          ))}
          <AddButton onClick={addDosage} label="Add Another Items" />
        </div>
      </div>

      {/* Usage */}
      <div>
        <h3 className="mb-4 text-lg font-semibold text-foreground">Usage</h3>
        <div className="space-y-3">
          {data.usage.map((item) => (
            <div key={item.id} className="flex items-center gap-3">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowUsageIconPicker(showUsageIconPicker === item.id ? null : item.id)}
                  className="flex h-12 w-24 flex-shrink-0 items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {item.icon ? (
                    <span className="text-2xl">{item.icon}</span>
                  ) : (
                    'Add Icon'
                  )}
                </button>
                
                {/* Icon Picker Dropdown */}
                {showUsageIconPicker === item.id && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setShowUsageIconPicker(null)}
                    />
                    <div className="absolute left-0 top-14 z-20 rounded-lg border border-border bg-white p-3 shadow-lg">
                      <div className="grid grid-cols-3 gap-2">
                        {EMOJI_ICONS.map((emoji) => (
                          <button
                            key={emoji}
                            type="button"
                            onClick={() => handleUsageIconSelect(item.id, emoji)}
                            className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-background text-2xl transition-colors hover:border-primary hover:bg-primary/5"
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
              <input
                type="text"
                value={item.text1}
                onChange={(e) => updateUsage(item.id, 'text1', e.target.value)}
                placeholder="e.g., Morning"
                className="flex-1 rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <input
                type="text"
                value={item.text2}
                onChange={(e) => updateUsage(item.id, 'text2', e.target.value)}
                placeholder="e.g., After breakfast"
                className="flex-1 rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              {data.usage.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeUsage(item.id)}
                  className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>
          ))}
          <AddButton onClick={addUsage} label="Add Another Items" />
        </div>
      </div>

      {/* Primary Ingredients */}
      <div>
        <h3 className="mb-4 text-lg font-semibold text-foreground">Primary Ingredients</h3>
        <div className="relative mb-3">
          <input
            type="text"
            value={primarySearchTerm}
            onChange={(e) => {
              setPrimarySearchTerm(e.target.value);
              setShowPrimaryDropdown(true);
            }}
            onFocus={() => setShowPrimaryDropdown(true)}
            placeholder="Search for the ingredient"
            className="w-full rounded-lg border border-border bg-background px-4 py-2.5 pr-10 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          
          {/* Dropdown */}
          {showPrimaryDropdown && (
            <>
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setShowPrimaryDropdown(false)}
              />
              <div className="absolute z-20 mt-2 max-h-64 w-full overflow-y-auto rounded-lg border border-border bg-white shadow-lg">
                {filteredPrimaryIngredients.length > 0 ? (
                  filteredPrimaryIngredients.map((ingredient) => (
                    <div
                      key={ingredient.id}
                      onClick={() => addPrimaryIngredient(ingredient.id)}
                      className="flex cursor-pointer items-center gap-3 border-b border-border px-4 py-3 transition-colors last:border-b-0 hover:bg-secondary/60"
                    >
                      <img src={ingredient.image} alt={ingredient.name} className="h-10 w-10 rounded object-cover" />
                      <span className="text-sm font-medium text-foreground">{ingredient.name}</span>
                    </div>
                  ))
                ) : (
                  <div className="px-4 py-3 text-sm text-muted-foreground">No ingredients found</div>
                )}
              </div>
            </>
          )}
        </div>
        
        {/* Selected Ingredients List */}
        {data.primaryIngredients.length > 0 && (
          <div className="mb-3 space-y-2">
            {data.primaryIngredients.map((ingredientId) => {
              const ingredient = DUMMY_INGREDIENTS.find(ing => ing.id === ingredientId);
              if (!ingredient) return null;
              return (
                <div
                  key={ingredient.id}
                  className="flex items-center gap-3 rounded-lg border border-primary bg-primary/5 px-4 py-3"
                >
                  <img src={ingredient.image} alt={ingredient.name} className="h-10 w-10 rounded object-cover" />
                  <span className="text-sm font-medium text-foreground">{ingredient.name}</span>
                </div>
              );
            })}
          </div>
        )}
        <AddButton onClick={() => setShowPrimaryDropdown(true)} label="Add Another Ingredients" />
      </div>

      {/* All Ingredients */}
      <div>
        <h3 className="mb-4 text-lg font-semibold text-foreground">All Ingredients</h3>
        <div className="relative mb-3">
          <input
            type="text"
            value={allSearchTerm}
            onChange={(e) => {
              setAllSearchTerm(e.target.value);
              setShowAllDropdown(true);
            }}
            onFocus={() => setShowAllDropdown(true)}
            placeholder="Search for the ingredient"
            className="w-full rounded-lg border border-border bg-background px-4 py-2.5 pr-10 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          
          {/* Dropdown */}
          {showAllDropdown && (
            <>
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setShowAllDropdown(false)}
              />
              <div className="absolute z-20 mt-2 max-h-64 w-full overflow-y-auto rounded-lg border border-border bg-white shadow-lg">
                {filteredAllIngredients.length > 0 ? (
                  filteredAllIngredients.map((ingredient) => (
                    <div
                      key={ingredient.id}
                      onClick={() => addAllIngredient(ingredient.id)}
                      className="flex cursor-pointer items-center gap-3 border-b border-border px-4 py-3 transition-colors last:border-b-0 hover:bg-secondary/60"
                    >
                      <img src={ingredient.image} alt={ingredient.name} className="h-10 w-10 rounded object-cover" />
                      <span className="text-sm font-medium text-foreground">{ingredient.name}</span>
                    </div>
                  ))
                ) : (
                  <div className="px-4 py-3 text-sm text-muted-foreground">No ingredients found</div>
                )}
              </div>
            </>
          )}
        </div>
        
        {/* Selected Ingredients List */}
        {data.allIngredients.length > 0 && (
          <div className="mb-3 space-y-2">
            {data.allIngredients.map((ingredientId) => {
              const ingredient = DUMMY_INGREDIENTS.find(ing => ing.id === ingredientId);
              if (!ingredient) return null;
              return (
                <div
                  key={ingredient.id}
                  className="flex items-center gap-3 rounded-lg border border-primary bg-primary/5 px-4 py-3"
                >
                  <img src={ingredient.image} alt={ingredient.name} className="h-10 w-10 rounded object-cover" />
                  <span className="text-sm font-medium text-foreground">{ingredient.name}</span>
                </div>
              );
            })}
          </div>
        )}
        <AddButton onClick={() => setShowAllDropdown(true)} label="Add Another Ingredients" />
      </div>

      {/* Duration */}
      <div>
        <h3 className="mb-4 text-lg font-semibold text-foreground">Duration</h3>
        <div className="space-y-3">
          {data.duration.map((item) => (
            <div key={item.id} className="flex items-center gap-3">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowDurationIconPicker(showDurationIconPicker === item.id ? null : item.id)}
                  className="flex h-12 w-24 flex-shrink-0 items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {item.icon ? (
                    <span className="text-2xl">{item.icon}</span>
                  ) : (
                    'Add Icon'
                  )}
                </button>
                
                {/* Icon Picker Dropdown */}
                {showDurationIconPicker === item.id && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setShowDurationIconPicker(null)}
                    />
                    <div className="absolute left-0 top-14 z-20 rounded-lg border border-border bg-white p-3 shadow-lg">
                      <div className="grid grid-cols-3 gap-2">
                        {EMOJI_ICONS.map((emoji) => (
                          <button
                            key={emoji}
                            type="button"
                            onClick={() => handleDurationIconSelect(item.id, emoji)}
                            className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-background text-2xl transition-colors hover:border-primary hover:bg-primary/5"
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
              <input
                type="text"
                value={item.text}
                onChange={(e) => updateDuration(item.id, e.target.value)}
                placeholder="e.g., Use continuously for 3 months for best results"
                className="flex-1 rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              {data.duration.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeDuration(item.id)}
                  className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>
          ))}
          <AddButton onClick={addDuration} label="Add Another Items" />
        </div>
      </div>
    </div>
  );
}
