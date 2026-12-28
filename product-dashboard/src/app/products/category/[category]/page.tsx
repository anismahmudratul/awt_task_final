"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import ProductCard from "@/custom_components/ProductCard";
import ProductCardSkeleton from "@/custom_components/ProductCardSkeleton";
import { api, extractErrorMessages, sortNewestFirst } from "@/lib/api";
import { Product } from "@/types/product";

function CategoryProductsContent() {
  const params = useParams<{ category: string }>();
  const rawCategory = params?.category ?? "";
  const decodedCategory = decodeURIComponent(rawCategory);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!decodedCategory) return;

    async function loadCategoryProducts() {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get<Product[]>(
          `/products/category/${encodeURIComponent(decodedCategory)}`
        );
        const data = Array.isArray(response.data) ? response.data : [];
        setProducts(sortNewestFirst(data));
      } catch (err) {
        setError(extractErrorMessages(err).join(" "));
      } finally {
        setLoading(false);
      }
    }

    loadCategoryProducts();
  }, [decodedCategory]);

  async function handleToggleActive(id: number) {
    setError(null);
    try {
      const response = await api.patch<Product>(`/products/${id}/toggle`);
      const updated = response.data;
      setProducts((prev) =>
        prev.map((product) =>
          product.id === id
            ? updated ?? { ...product, isActive: !product.isActive }
            : product
        )
      );
    } catch (err) {
      setError(extractErrorMessages(err).join(" "));
    }
  }

  async function handleDelete(id: number) {
    const confirmed = window.confirm("Are you sure you want to delete this product?");
    if (!confirmed) return;

    setError(null);
    try {
      await api.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((product) => product.id !== id));
    } catch (err) {
      setError(extractErrorMessages(err).join(" "));
    }
  }

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          Category: {decodedCategory}
        </h1>
        <Link
          href="/products"
          className="text-sm font-medium text-brand underline transition-colors hover:text-brand-dark"
        >
          Back to products
        </Link>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/60 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {loading && <ProductCardSkeleton count={6} />}

      {!loading && !error && products.length === 0 && (
        <p className="text-zinc-600 dark:text-zinc-400">
          No products yet in this category.
        </p>
      )}

      {!loading && products.length > 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onToggleActive={handleToggleActive}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default function CategoryProductsPage() {
  return (
    <Suspense fallback={<ProductCardSkeleton count={6} />}>
      <CategoryProductsContent />
    </Suspense>
  );
}
