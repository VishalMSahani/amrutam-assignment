'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { StepIndicator } from '@/components/add-product/step-indicator';
import { GeneralInformation } from '@/components/add-product/step1-general-information';
import { Benefits } from '@/components/add-product/step2-benefits';
import { Properties } from '@/components/add-product/step3-properties';
import { FAQ } from '@/components/add-product/step4-faq';
import { Overview } from '@/components/add-product/step5-overview';

const STORAGE_KEY = 'add_product_data';
const PRODUCTS_LIST_KEY = 'products_list';

type ProductData = {
  step1: {
    productName: string;
    subtitle: string;
    quantities: Array<{ id: string; quantity: string; duration: string; price: string }>;
    description: string;
    images: string[];
  };
  step2: {
    primaryBenefits: Array<{ id: string; text: string }>;
    secondaryBenefits: Array<{ id: string; icon?: string; text: string }>;
  };
  step3: {
    dosage: Array<{ id: string; icon?: string; text: string }>;
    usage: Array<{ id: string; icon?: string; text1: string; text2: string }>;
    primaryIngredients: string[];
    allIngredients: string[];
    duration: Array<{ id: string; icon?: string; text: string }>;
    availableIngredients: Array<{ id: string; name: string; image: string }>;
  };
  step4: {
    faqs: Array<{ id: string; question: string; answer: string }>;
    displayTitle: string;
    relatedProducts: Array<{ id: string; image?: string; name: string }>;
  };
};

const initialData: ProductData = {
  step1: {
    productName: '',
    subtitle: '',
    quantities: [{ id: '1', quantity: '', duration: '', price: '' }],
    description: '',
    images: []
  },
  step2: {
    primaryBenefits: [
      { id: '1', text: '' }
    ],
    secondaryBenefits: [
      { id: '1', text: '' }
    ]
  },
  step3: {
    dosage: [
      { id: '1', text: '' }
    ],
    usage: [
      { id: '1', text1: '', text2: '' }
    ],
    primaryIngredients: [],
    allIngredients: [],
    duration: [
      { id: '1', text: '' }
    ],
    availableIngredients: [
      { id: '1', name: 'Bhringraj', image: '/ingredient/1.png' },
      { id: '2', name: 'Sariva', image: '/ingredient/2.png' },
      { id: '3', name: 'Gudahal', image: '/ingredient/3.png' },
      { id: '4', name: 'Jatamansi', image: '/ingredient/4.png' }
    ]
  },
  step4: {
    faqs: [
      { id: '1', question: '', answer: '' }
    ],
    displayTitle: '',
    relatedProducts: [
      { id: '1', name: '' }
    ]
  }
};

function AddProductContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const productId = searchParams.get('id');
  const [currentStep, setCurrentStep] = useState(1);
  const [productData, setProductData] = useState<ProductData>(initialData);
  const [isEditing, setIsEditing] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    if (productId) {
      // Load product from products list for editing
      const productsData = localStorage.getItem(PRODUCTS_LIST_KEY);
      if (productsData) {
        try {
          const products = JSON.parse(productsData);
          const product = products.find((p: any) => p.id === productId);
          if (product) {
            setProductData(product.data);
            setIsEditing(true);
          }
        } catch (e) {
          console.error('Failed to load product for editing');
        }
      }
    } else {
      // Load draft data for new product
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          setProductData(JSON.parse(saved));
        } catch (e) {
          console.error('Failed to parse saved data');
        }
      }
    }
  }, [productId]);

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(productData));
  }, [productData]);

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSave = () => {
    // Get existing products from localStorage
    const productsData = localStorage.getItem(PRODUCTS_LIST_KEY);
    let products = productsData ? JSON.parse(productsData) : [];
    
    if (isEditing && productId) {
      // Update existing product
      products = products.map((p: any) => 
        p.id === productId ? { ...p, data: productData } : p
      );
      console.log('Product updated:', productData);
      alert('Product updated successfully!');
    } else {
      // Add new product
      const newProduct = {
        id: Date.now().toString(),
        name: productData.step1.productName || 'Untitled Product',
        description: productData.step1.description || 'No description',
        status: 'Active',
        image: productData.step1.images[0] || 'https://images.pexels.com/photos/4110256/pexels-photo-4110256.jpeg?auto=compress&cs=tinysrgb&w=100',
        data: productData
      };
      products.push(newProduct);
      console.log('Product saved:', productData);
      alert('Product saved successfully!');
    }
    
    // Save updated products list
    localStorage.setItem(PRODUCTS_LIST_KEY, JSON.stringify(products));
    // Clear draft data
    localStorage.removeItem(STORAGE_KEY);
    // Navigate to product list
    router.push('/product/product-list');
  };

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All unsaved changes will be lost.')) {
      localStorage.removeItem(STORAGE_KEY);
      router.push('/product/product-list');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span>Product</span>
        <span className="text-border">/</span>
        <span className="text-foreground font-medium">Add Product</span>
      </div>

      <StepIndicator currentStep={currentStep} />

      <div className="rounded-2xl border border-border bg-white p-8 shadow-sm">
        {currentStep === 1 && (
          <GeneralInformation
            data={productData.step1}
            onChange={(data) => setProductData({ ...productData, step1: data })}
          />
        )}

        {currentStep === 2 && (
          <Benefits
            data={productData.step2}
            onChange={(data) => setProductData({ ...productData, step2: data })}
          />
        )}

        {currentStep === 3 && (
          <Properties
            data={productData.step3}
            onChange={(data) => setProductData({ ...productData, step3: data })}
          />
        )}

        {currentStep === 4 && (
          <FAQ
            data={productData.step4}
            onChange={(data) => setProductData({ ...productData, step4: data })}
          />
        )}

        {currentStep === 5 && (
          <Overview productData={productData} />
        )}

        {currentStep < 5 && (
          <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
            <button
              onClick={handleCancel}
              className="px-6 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Cancel
            </button>
            <div className="flex gap-3">
              <button
                onClick={handleSave}
                className="rounded-lg bg-primary px-12 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Save
              </button>
              <button
                onClick={handleNext}
                className="rounded-lg border border-border bg-background px-12 py-3 text-base font-semibold text-foreground transition-colors hover:bg-muted"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {currentStep === 5 && (
          <div className="mt-8 flex items-center justify-center border-t border-border pt-6">
            <button
              onClick={handleSave}
              className="rounded-lg bg-primary px-12 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Submit
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AddProductPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
      <AddProductContent />
    </Suspense>
  );
}
