'use client';

import { TwoColumnField, AddButton } from './common-fields';
import { X } from 'lucide-react';

type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

type ProductRelated = {
  id: string;
  image?: string;
  name: string;
};

type Step4Data = {
  faqs: FAQItem[];
  displayTitle: string;
  relatedProducts: ProductRelated[];
};

type FAQProps = {
  data: Step4Data;
  onChange: (data: Step4Data) => void;
};

export function FAQ({ data, onChange }: FAQProps) {
  const addFAQ = () => {
    onChange({
      ...data,
      faqs: [...data.faqs, { id: Date.now().toString(), question: '', answer: '' }]
    });
  };

  const removeFAQ = (id: string) => {
    onChange({
      ...data,
      faqs: data.faqs.filter(f => f.id !== id)
    });
  };

  const updateFAQ = (id: string, field: 'question' | 'answer', value: string) => {
    onChange({
      ...data,
      faqs: data.faqs.map(f => f.id === id ? { ...f, [field]: value } : f)
    });
  };

  const addProduct = () => {
    onChange({
      ...data,
      relatedProducts: [...data.relatedProducts, { id: Date.now().toString(), name: '' }]
    });
  };

  const removeProduct = (id: string) => {
    onChange({
      ...data,
      relatedProducts: data.relatedProducts.filter(p => p.id !== id)
    });
  };

  const updateProduct = (id: string, field: 'name' | 'image', value: string) => {
    onChange({
      ...data,
      relatedProducts: data.relatedProducts.map(p => p.id === id ? { ...p, [field]: value } : p)
    });
  };

  const handleImageUpload = (id: string) => {
    // Placeholder for image upload
    const imageUrl = 'https://images.pexels.com/photos/4110256/pexels-photo-4110256.jpeg?auto=compress&cs=tinysrgb&w=100';
    updateProduct(id, 'image', imageUrl);
  };

  return (
    <div className="space-y-8">
      {/* FAQ Section */}
      <div>
        <h2 className="mb-6 text-xl font-semibold text-foreground">FAQ</h2>
        <div className="space-y-4">
          {data.faqs.map((faq) => (
            <div key={faq.id} className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    Enter Question<span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => updateFAQ(faq.id, 'question', e.target.value)}
                    placeholder="What are benefits of this product?"
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div className="flex items-end gap-3">
                  <div className="flex-1">
                    <label className="mb-2 block text-sm font-medium text-foreground">
                      Enter Answer<span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      value={faq.answer}
                      onChange={(e) => updateFAQ(faq.id, 'answer', e.target.value)}
                      placeholder="benefits of this product"
                      className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  {data.faqs.length > 1 && (
                    <button
                      onClick={() => removeFAQ(faq.id)}
                      className="mb-0.5 rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <AddButton onClick={addFAQ} label="Add Another FAQ" />
      </div>

      {/* Additional Product Display */}
      <div>
        <h3 className="mb-6 text-lg font-semibold text-foreground">Additional Product Display</h3>
        
        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium text-foreground">
            Select Title<span className="text-destructive">*</span>
          </label>
          <input
            type="text"
            value={data.displayTitle}
            onChange={(e) => onChange({ ...data, displayTitle: e.target.value })}
            placeholder="Products for Related Concerns"
            className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="space-y-3">
          {data.relatedProducts.map((product) => (
            <div key={product.id} className="flex items-center gap-3">
              <button
                onClick={() => handleImageUpload(product.id)}
                className="flex h-12 w-24 flex-shrink-0 items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {product.image ? (
                  <img src={product.image} alt="Product" className="h-full w-full rounded-lg object-cover" />
                ) : (
                  'Add Image'
                )}
              </button>
              <input
                type="text"
                value={product.name}
                onChange={(e) => updateProduct(product.id, 'name', e.target.value)}
                placeholder="Add Product"
                className="flex-1 rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              {data.relatedProducts.length > 1 && (
                <button
                  onClick={() => removeProduct(product.id)}
                  className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>
          ))}
        </div>
        <AddButton onClick={addProduct} label="Add Another Product" />
      </div>
    </div>
  );
}
