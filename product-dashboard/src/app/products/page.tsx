import ProductCard from "@/custom_components/ProductCard";
import { mockProducts } from "@/data/products";

export default function ProductsPage() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold">Products</h1>
        <p className="text-zinc-600">Browse all {mockProducts.length} items in the inventory.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
