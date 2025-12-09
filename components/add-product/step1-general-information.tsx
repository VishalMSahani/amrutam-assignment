'use client';

import { useState, useEffect, useRef } from 'react';
import { Plus, X, Upload, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

const PRODUCT_NAMES_KEY = 'product_name_options';
const SUBTITLES_KEY = 'subtitle_options';

type QuantityRow = {
  id: string;
  quantity: string;
  duration: string;
  price: string;
};

type Step1Data = {
  productName: string;
  subtitle: string;
  quantities: QuantityRow[];
  description: string;
  images: string[];
};

type GeneralInformationProps = {
  data: Step1Data;
  onChange: (data: Step1Data) => void;
};

export function GeneralInformation({ data, onChange }: GeneralInformationProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [productNameOptions, setProductNameOptions] = useState<string[]>([]);
  const [subtitleOptions, setSubtitleOptions] = useState<string[]>([]);
  const [showProductNameInput, setShowProductNameInput] = useState(false);
  const [showSubtitleInput, setShowSubtitleInput] = useState(false);
  const [newProductName, setNewProductName] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');

  // Load product names and subtitles from localStorage on mount
  useEffect(() => {
    const savedProductNames = localStorage.getItem(PRODUCT_NAMES_KEY);
    const savedSubtitles = localStorage.getItem(SUBTITLES_KEY);
    
    if (savedProductNames) {
      try {
        setProductNameOptions(JSON.parse(savedProductNames));
      } catch (e) {
        setProductNameOptions(['Product 1', 'Product 2']);
      }
    } else {
      setProductNameOptions(['Product 1', 'Product 2']);
    }
    
    if (savedSubtitles) {
      try {
        setSubtitleOptions(JSON.parse(savedSubtitles));
      } catch (e) {
        setSubtitleOptions(['Subtitle 1', 'Subtitle 2']);
      }
    } else {
      setSubtitleOptions(['Subtitle 1', 'Subtitle 2']);
    }
  }, []);

  // Save product names to localStorage when they change
  useEffect(() => {
    if (productNameOptions.length > 0) {
      localStorage.setItem(PRODUCT_NAMES_KEY, JSON.stringify(productNameOptions));
    }
  }, [productNameOptions]);

  // Save subtitles to localStorage when they change
  useEffect(() => {
    if (subtitleOptions.length > 0) {
      localStorage.setItem(SUBTITLES_KEY, JSON.stringify(subtitleOptions));
    }
  }, [subtitleOptions]);

  const addQuantity = () => {
    onChange({
      ...data,
      quantities: [...data.quantities, { id: Date.now().toString(), quantity: '', duration: '', price: '' }]
    });
  };

  const removeQuantity = (id: string) => {
    if (data.quantities.length <= 1) return; // keep at least one row visible
    onChange({
      ...data,
      quantities: data.quantities.filter(q => q.id !== id)
    });
  };

  const addProductNameOption = () => {
    if (newProductName.trim() && !productNameOptions.includes(newProductName.trim())) {
      const updatedOptions = [...productNameOptions, newProductName.trim()];
      setProductNameOptions(updatedOptions);
      onChange({ ...data, productName: newProductName.trim() });
      setNewProductName('');
      setShowProductNameInput(false);
    }
  };

  const addSubtitleOption = () => {
    if (newSubtitle.trim() && !subtitleOptions.includes(newSubtitle.trim())) {
      const updatedOptions = [...subtitleOptions, newSubtitle.trim()];
      setSubtitleOptions(updatedOptions);
      onChange({ ...data, subtitle: newSubtitle.trim() });
      setNewSubtitle('');
      setShowSubtitleInput(false);
    }
  };

  const updateQuantity = (id: string, field: keyof QuantityRow, value: string) => {
    onChange({
      ...data,
      quantities: data.quantities.map(q => q.id === id ? { ...q, [field]: value } : q)
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages: string[] = [];
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          newImages.push(reader.result as string);
          if (newImages.length === files.length) {
            onChange({
              ...data,
              images: [...data.images, ...newImages]
            });
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    checkScroll();
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScroll);
      window.addEventListener('resize', checkScroll);
      return () => {
        container.removeEventListener('scroll', checkScroll);
        window.removeEventListener('resize', checkScroll);
      };
    }
  }, [data.images]);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-foreground">General Information</h2>

      {/* Product Name */}
        <div className="relative">
          <label className="absolute -top-2.5 left-3 bg-background px-1 text-xs font-medium text-foreground z-10">
            Product Name<span className="text-destructive">*</span>
          </label>
          {showProductNameInput ? (
            <div className="flex gap-2">
              <input
                type="text"
                value={newProductName}
                onChange={(e) => setNewProductName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addProductNameOption()}
                placeholder="Enter new product name"
                className="flex-1 rounded-lg border border-border bg-background px-4 py-3 text-sm h-12 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                autoFocus
              />
              <button
                onClick={addProductNameOption}
                className="flex h-12 items-center justify-center rounded-lg border border-primary bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setShowProductNameInput(false);
                  setNewProductName('');
                }}
                className="flex h-12 items-center justify-center rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground hover:bg-secondary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Select value={data.productName} onValueChange={(value) => {
              if (value === '__add_new__') {
                setShowProductNameInput(true);
              } else {
                onChange({ ...data, productName: value });
              }
            }}>
              <SelectTrigger className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm h-12">
                <SelectValue placeholder="Label" />
              </SelectTrigger>
              <SelectContent>
                {productNameOptions.map((option) => (
                  <SelectItem key={option} value={option}>{option}</SelectItem>
                ))}
                <SelectItem value="__add_new__" className="text-primary font-medium">
                  + Add New Product Name
                </SelectItem>
              </SelectContent>
            </Select>
          )}
        </div>

      {/* Subtitle */}
        <div className="relative">
          <label className="absolute -top-2.5 left-3 bg-background px-1 text-xs font-medium text-foreground z-10">
            Subtitle<span className="text-destructive">*</span>
          </label>
          {showSubtitleInput ? (
            <div className="flex gap-2">
              <input
                type="text"
                value={newSubtitle}
                onChange={(e) => setNewSubtitle(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addSubtitleOption()}
                placeholder="Enter new subtitle"
                className="flex-1 rounded-lg border border-border bg-background px-4 py-3 text-sm h-12 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                autoFocus
              />
              <button
                onClick={addSubtitleOption}
                className="flex h-12 items-center justify-center rounded-lg border border-primary bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setShowSubtitleInput(false);
                  setNewSubtitle('');
                }}
                className="flex h-12 items-center justify-center rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground hover:bg-secondary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Select value={data.subtitle} onValueChange={(value) => {
              if (value === '__add_new__') {
                setShowSubtitleInput(true);
              } else {
                onChange({ ...data, subtitle: value });
              }
            }}>
              <SelectTrigger className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm h-12">
                <SelectValue placeholder="Label" />
              </SelectTrigger>
              <SelectContent>
                {subtitleOptions.map((option) => (
                  <SelectItem key={option} value={option}>{option}</SelectItem>
                ))}
                <SelectItem value="__add_new__" className="text-primary font-medium">
                  + Add New Subtitle
                </SelectItem>
              </SelectContent>
            </Select>
          )}
        </div>

      {/* Quantity Section */}
      <div className="space-y-4">
        {data.quantities.map((item, index) => (
          <div key={item.id} className="flex gap-4">
            <div className="flex-1 grid grid-cols-3 gap-3">
              {/* Select Quantity */}
              <div className="relative">
                <label className="absolute -top-2.5 left-3 bg-background px-1 text-xs font-medium text-foreground z-10">
                  Select Quantity<span className="text-destructive">*</span>
                </label>
                <div className="space-y-2">
                  <Select
                    value={item.quantity}
                    onValueChange={(value) => updateQuantity(item.id, 'quantity', value)}
                  >
                    <SelectTrigger className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm h-12">
                      <SelectValue placeholder="Label" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="170 GM">170 GM</SelectItem>
                      <SelectItem value="250 GM">250 GM</SelectItem>
                      <SelectItem value="500 GM">500 GM</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex items-center justify-center rounded-lg bg-secondary/60 px-4 py-2.5 text-sm font-medium text-foreground min-h-[44px]">
                    {item.quantity}
                  </div>
                </div>
              </div>

              {/* Month / Jar */}
              <div className="relative">
                <label className="absolute -top-2.5 left-3 bg-background px-1 text-xs font-medium text-foreground z-10">
                  Month / Jar
                </label>
                <div className="space-y-2">
                  <input
                    type="text"
                    value={item.duration}
                    onChange={(e) => updateQuantity(item.id, 'duration', e.target.value)}
                    placeholder="Label"
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  <div className="flex items-center justify-center rounded-lg bg-secondary/60 px-4 py-2.5 text-sm font-medium text-foreground min-h-[44px]">
                    {item.duration}
                  </div>
                </div>
              </div>

              {/* Add Price */}
              <div className="relative">
                <label className="absolute -top-2.5 left-3 bg-background px-1 text-xs font-medium text-foreground z-10">
                  Add Price<span className="text-destructive">*</span>
                </label>
                <div className="space-y-2">
                  <input
                    type="text"
                    value={item.price}
                    onChange={(e) => updateQuantity(item.id, 'price', e.target.value)}
                    placeholder="Label"
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  <div className="flex items-center justify-center rounded-lg bg-secondary/60 px-4 py-2.5 text-sm font-medium text-foreground min-h-[44px]">
                    {item.price ? `₹ ${item.price}` : ''}
                  </div>
                </div>
              </div>
            </div>

            {/* Actions Column */}
            <div className="flex w-32 flex-col items-center gap-3 pt-2">
              {index === 0 && (
                <button
                  type="button"
                  onClick={addQuantity}
                  className='flex gap-3 items-center justify-center mb-3 text-primary'
                >
                 <Plus className='p-1 font-semibold border-2 border-primary rounded-md'/> 
                 <p className='font-semibold'>Add more</p>    
                </button>
              )}
              {data.quantities.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeQuantity(item.id)}
                  className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label="Remove"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Description */}
      <div className="relative">
        <label className="absolute -top-2.5 left-3 bg-background px-1 text-xs font-medium text-foreground z-10">
          Product Description<span className="text-destructive">*</span>
        </label>
        <textarea
          value={data.description}
          onChange={(e) => onChange({ ...data, description: e.target.value })}
          rows={3}
          placeholder="description. Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been."
          className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      {/* Product Image */}
      <div className="relative">
        <label className="absolute -top-2.5 left-3 bg-background px-1 text-xs font-medium text-foreground z-10">
          Product Image<span className="text-destructive">*</span>
        </label>
        <div className="rounded-lg border border-border bg-background p-6">
          <div className="grid grid-cols-6 gap-6">
            {/* Images Section - takes 5 columns when images exist, 0 when empty */}
            {data.images.length > 0 && (
              <div className="col-span-5 relative flex items-center">
                {/* Left Scroll Button */}
                {data.images.length > 3 && canScrollLeft && (
                  <button
                    type="button"
                    onClick={() => scroll('left')}
                    className="absolute left-0 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-background shadow-md border border-border transition-colors hover:bg-muted"
                    style={{ transform: 'translateX(-50%)' }}
                  >
                    <ChevronLeft className="h-4 w-4 text-foreground" />
                  </button>
                )}

                {/* Images Container */}
                <div 
                  ref={scrollContainerRef}
                  className="flex gap-4 overflow-x-hidden scrollbar-hide scroll-smooth w-full"
                  style={{ 
                    scrollbarWidth: 'none', 
                    msOverflowStyle: 'none'
                  }}
                >
                  {data.images.map((img, index) => (
                    <div key={index} className="relative h-48 flex-shrink-0 overflow-hidden rounded-lg border border-border" style={{ width: 'calc((100% - 2rem) / 3)' }}>
                      {index === 0 && (
                        <div className="absolute left-3 top-3 z-10 rounded-md bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                          Key Ingredients
                        </div>
                      )}
                      <img src={img} alt={`Product ${index + 1}`} className="h-full w-full object-cover" />
                    </div>
                  ))}
                </div>

                {/* Right Scroll Button */}
                {data.images.length > 3 && canScrollRight && (
                  <button
                    type="button"
                    onClick={() => scroll('right')}
                    className="absolute right-0 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-background shadow-md border border-border transition-colors hover:bg-muted"
                    style={{ transform: 'translateX(50%)' }}
                  >
                    <ChevronRight className="h-4 w-4 text-foreground" />
                  </button>
                )}
              </div>
            )}

            {/* Upload Area - takes 1 column, or full width if no images */}
            <div className={data.images.length > 0 ? "col-span-1" : "col-span-6"}>
              <div className="flex h-48 w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-secondary/20">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted mb-3">
                  <Upload className="h-6 w-6 text-muted-foreground" />
                </div>
                <div className="mb-2 text-sm text-foreground font-medium text-center">Drag and drop</div>
                <div className="mb-3 text-sm text-muted-foreground">or</div>
                <button
                  type="button"
                  onClick={handleBrowseClick}
                  className="rounded-lg bg-primary px-6 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Browse
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
            </div>
          </div>

          {/* Pagination Dots */}
          {data.images.length > 0 && (
            <div className="mt-4 flex justify-center gap-2">
              {data.images.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 w-2 rounded-full transition-colors ${
                    index < 3 ? 'bg-foreground' : 'bg-muted-foreground/30'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
