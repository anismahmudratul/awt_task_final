"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api, extractErrorMessages } from "@/lib/api";
import { Product } from "@/types/product";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get<Product[]>("/products");
        setProducts(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        setError(extractErrorMessages(err).join(" "));
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const totalProducts = products.length;
  const activeProducts = products.filter((product) => product.isActive).length;
  const totalStock = products.reduce((sum, product) => sum + Number(product.stock || 0), 0);

  return (
    <section className="flex flex-col gap-8 py-8">
      <div className="flex flex-col gap-3">
        <h1 className="text-4xl font-bold tracking-tight" style={{ color: "var(--color-primary)" }}>
          Product Inventory Dashboard
        </h1>
        <p className="text-lg text-zinc-600 max-w-2xl">
          Track products, monitor stock levels, and inspect inventory details across all categories.
        </p>
      </div>

      {loading && <p className="text-zinc-600">Loading...</p>}

      {error && (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-700"
        >
          Failed to load dashboard stats: {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div
            className="rounded-lg p-6 shadow-sm"
            style={{ border: "1px solid var(--color-border)", background: "var(--color-bg-card)" }}
          >
            <p className="text-sm font-medium text-zinc-500">Total Products</p>
            <p className="mt-2 text-3xl font-bold">{totalProducts}</p>
          </div>

          <div
            className="rounded-lg p-6 shadow-sm"
            style={{ border: "1px solid var(--color-border)", background: "var(--color-bg-card)" }}
          >
            <p className="text-sm font-medium text-zinc-500">Active Products</p>
            <p className="mt-2 text-3xl font-bold">{activeProducts}</p>
          </div>

          <div
            className="rounded-lg p-6 shadow-sm"
            style={{ border: "1px solid var(--color-border)", background: "var(--color-bg-card)" }}
          >
            <p className="text-sm font-medium text-zinc-500">Total Stock</p>
            <p className="mt-2 text-3xl font-bold">{totalStock}</p>
          </div>
        </div>
      )}

      <div>
        <Link
          href="/products"
          className="inline-block rounded-md px-5 py-2.5 text-sm font-medium text-white"
          style={{ background: "var(--color-primary)" }}
        >
          Browse Products
        </Link>
      </div>
    </section>
  );
}
