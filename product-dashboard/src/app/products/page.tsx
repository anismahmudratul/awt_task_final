"use client";

import Link from "next/link";
import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import ProductCard from "@/custom_components/ProductCard";
import { api, extractErrorMessages, sortNewestFirst } from "@/lib/api";
import { Product } from "@/types/product";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [keyword, setKeyword] = useState("");

  const loadAllProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get<Product[]>("/products");
      const data = Array.isArray(response.data) ? response.data : [];
      setProducts(sortNewestFirst(data));
    } catch (err) {
      setError(extractErrorMessages(err).join(" "));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllProducts();
  }, [loadAllProducts]);

  const categories = useMemo(() => {
    return Array.from(new Set(products.map((product) => product.category)));
  }, [products]);

  async function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = keyword.trim();

    if (!trimmed) {
      await loadAllProducts();
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await api.get<Product[]>("/products/search", {
        params: { keyword: trimmed },
      });
      const data = Array.isArray(response.data) ? response.data : [];
      setProducts(sortNewestFirst(data));
    } catch (err) {
      setError(extractErrorMessages(err).join(" "));
    } finally {
      setLoading(false);
    }
  }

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
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="text-zinc-600">Browse and manage products from the inventory API.</p>
        </div>

        <Link
          href="/products/new"
          className="rounded-md px-4 py-2 text-sm font-medium text-white"
          style={{ background: "var(--color-primary)" }}
        >
          Add Product
        </Link>
      </div>

      <form onSubmit={handleSearch} className="flex flex-wrap gap-2">
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Search products by keyword..."
          className="flex-1 min-w-[220px] rounded-md border px-3 py-2 text-sm"
          style={{ borderColor: "var(--color-border)" }}
        />
        <button
          type="submit"
          className="rounded-md px-4 py-2 text-sm font-medium text-white"
          style={{ background: "var(--color-primary)" }}
        >
          Search
        </button>
      </form>

      {categories.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="font-medium text-zinc-600">Categories:</span>
          {categories.map((category) => (
            <Link
              key={category}
              href={`/products/category/${encodeURIComponent(category)}`}
              className="rounded-full border px-3 py-1 hover:underline"
              style={{ borderColor: "var(--color-border)" }}
            >
              {category}
            </Link>
          ))}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {loading && <p className="text-zinc-600">Loading...</p>}

      {!loading && !error && products.length === 0 && (
        <p className="text-zinc-600">No products yet</p>
      )}

      {!loading && products.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
