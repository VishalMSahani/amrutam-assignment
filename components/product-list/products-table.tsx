'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, Plus, Download, ArrowUpDown } from 'lucide-react';
import { ProductDetailsCard } from './product-details-card';
import Image from 'next/image';

const PRODUCTS_LIST_KEY = 'products_list';

type Product = {
  id: string;
  name: string;
  description: string;
  status: string;
  image: string;
  data?: any;
};

const initialProducts: Product[] = [
  {
    id: 'dummy-1',
    name: 'Amrutam Amla Churna',
    description: 'Pure Ayurvedic Amla powder rich in Vitamin C, supports immunity, digestive health, and promotes healthy hair and skin naturally.',
    status: 'Active',
    image: 'https://images.pexels.com/photos/4110256/pexels-photo-4110256.jpeg?auto=compress&cs=tinysrgb&w=100'
  },
  {
    id: 'dummy-2',
    name: 'Ashwagandha Capsules',
    description: 'Premium adaptogenic herb capsules that help reduce stress, improve energy levels, and support overall wellness and vitality.',
    status: 'Active',
    image: 'https://images.pexels.com/photos/7262796/pexels-photo-7262796.jpeg?auto=compress&cs=tinysrgb&w=100'
  },
  {
    id: 'dummy-3',
    name: 'Triphala Powder',
    description: 'Traditional Ayurvedic blend of three fruits that aids digestion, detoxification, and promotes healthy metabolism and immunity.',
    status: 'Active',
    image: 'https://images.pexels.com/photos/4021808/pexels-photo-4021808.jpeg?auto=compress&cs=tinysrgb&w=100'
  },
  {
    id: 'dummy-4',
    name: 'Brahmi Hair Oil',
    description: 'Herbal hair oil infused with Brahmi and natural ingredients that nourishes scalp, reduces hair fall, and promotes thick, lustrous hair.',
    status: 'Active',
    image: 'https://images.pexels.com/photos/3685523/pexels-photo-3685523.jpeg?auto=compress&cs=tinysrgb&w=100'
  },
];

export function ProductsTable() {
  const router = useRouter();
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>(initialProducts);

  // Load products from localStorage
  useEffect(() => {
    const productsData = localStorage.getItem(PRODUCTS_LIST_KEY);
    if (productsData) {
      try {
        const savedProducts = JSON.parse(productsData);
        if (savedProducts.length > 0) {
          // Merge saved products with dummy products, removing duplicate dummy IDs
          const dummyIds = initialProducts.map(p => p.id);
          const nonDummyProducts = savedProducts.filter((p: Product) => !dummyIds.includes(p.id));
          setProducts([...initialProducts, ...nonDummyProducts]);
        } else {
          setProducts(initialProducts);
        }
      } catch (e) {
        console.error('Failed to load products from localStorage');
        setProducts(initialProducts);
      }
    } else {
      setProducts(initialProducts);
    }
  }, []);

  const handleProductSelect = (productId: string) => {
    setSelectedProduct(selectedProduct === productId ? null : productId);
  };

  const handleEdit = (product: Product) => {
    // Navigate to add-product page with product id for editing
    router.push(`/product/add-product?id=${product.id}`);
  };

  const handleStatusChange = (product: Product, newStatus: string) => {
    const updatedProducts = products.map(p => p.id === product.id ? { ...p, status: newStatus } : p);
    setProducts(updatedProducts);
    
    // Update localStorage only with non-dummy products
    const dummyIds = initialProducts.map(p => p.id);
    const nonDummyProducts = updatedProducts.filter(p => !dummyIds.includes(p.id));
    localStorage.setItem(PRODUCTS_LIST_KEY, JSON.stringify(nonDummyProducts));
  };

  const selected = products.find(p => p.id === selectedProduct);

  return (
    <div className="space-y-4">
      {/* Product Details Panel */}
      {selected && (
        <ProductDetailsCard 
          product={selected} 
          onEdit={handleEdit}
          onStatusChange={handleStatusChange}
        />
      )}

      {/* Products Table */}
      <div className="rounded-2xl bg-white shadow-sm px-4">
        <div className="flex items-center justify-between  p-4">
          <div className="flex flex-1 items-center gap-4">
            <h2 className="text-lg font-semibold text-foreground">Products List</h2>
            <div className="relative flex-1 max-w-md">
              <Image 
                src="/icons/search.svg"
                alt="Search Icon"
                width={30}
                height={30}
               className="absolute left-3 top-1/2 h-6 w-6 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search here"
                className="w-full rounded-2xl border-input bg-gray-100 py-3 pl-12 pr-4 text-lg  focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <Link 
              href="/product/add-product" 
              className="rounded-lg font-bold bg-primary/5 p-2 transition-colors hover:bg-primary/10"
            >
              <Plus className="h-7 w-7 text-primary font-bold" />
            </Link>
          </div>
          <div className="ml-4 flex items-center gap-2">
            <button className="rounded-lg bg-gray-100 p-2 transition-colors hover:bg-muted">
              <Download className="h-5 w-5 text-primary" />
            </button>
            <button className="rounded-lg bg-gray-100 p-2 transition-colors hover:bg-muted">
              <ArrowUpDown className="h-5 w-5 text-foreground" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="w-12 py-3 px-4 text-left"></th>
                <th className="py-3 px-4 text-left text-sm font-semibold text-foreground">Products</th>
                <th className="py-3 px-4 text-left text-sm font-semibold text-foreground">Description</th>
                <th className="w-32 py-3 px-4 text-right text-sm font-semibold text-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr 
                  key={product.id} 
                  className={`h-3 hover:bg-muted/30 cursor-pointer ${
                    selectedProduct === product.id ? 'bg-secondary' : ''
                  }`}
                  onClick={() => handleProductSelect(product.id)}
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-center">
                      <input
                        type="radio"
                        checked={selectedProduct === product.id}
                        onChange={() => handleProductSelect(product.id)}
                        className="h-4 w-4 border-border text-primary focus:ring-primary focus:ring-offset-0"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <span className="text-sm font-medium text-foreground">{product.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <p className="line-clamp-1 text-sm text-foreground">{product.description}</p>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="inline-flex items-center px-3 py-1 text-sm font-semibold text-green-600">
                      {product.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
