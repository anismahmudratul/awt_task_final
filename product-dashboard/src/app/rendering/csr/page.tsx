"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api, extractErrorMessages } from "@/lib/api";
import { Product } from "@/types/product";

export default function CsrPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [fetchedAt, setFetchedAt] = useState<string | null>(null);

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get<Product[]>("/products");
        setProducts(Array.isArray(response.data) ? response.data : []);
        setFetchedAt(new Date().toLocaleTimeString());
      } catch (err) {
        setError(extractErrorMessages(err).join(" "));
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  return (
    <section className="flex flex-col gap-6 py-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-brand">
          CSR: Client-Side Rendering
        </h1>
        <Link
          href="/rendering"
          className="text-sm font-medium text-brand underline transition-colors hover:text-brand-dark"
        >
          Back to rendering overview
        </Link>
      </div>

      <div className="rounded-lg border border-zinc-200 bg-white p-4 text-sm shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <p className="font-semibold text-brand">Client-Side Data Fetch</p>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">
          Browser received data at:{" "}
          <span className="font-mono">{fetchedAt ?? "Waiting..."}</span>
        </p>
      </div>

      {loading && <p className="text-zinc-600 dark:text-zinc-400">Loading...</p>}

      {error && (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/60 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <p className="text-zinc-600 dark:text-zinc-400">No products yet</p>
      )}

      {!loading && products.length > 0 && (
        <ul className="flex flex-col gap-2 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          {products.map((product) => (
            <li
              key={product.id}
              className="border-b border-zinc-100 py-1.5 text-sm last:border-b-0 dark:border-zinc-800"
            >
              {product.name}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
