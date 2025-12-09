import { ProductsTable } from '@/components/product-list/products-table';

export default function ProductList() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-foreground">Products</h1>
      <ProductsTable />
    </div>
  );
}
