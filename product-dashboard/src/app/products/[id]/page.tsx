"use client";

import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import Button from "@/custom_components/Button";
import PriceStockForm from "@/custom_components/PriceStockForm";
import { api, extractErrorMessages } from "@/lib/api";
import { Product } from "@/types/product";

function ProductDetailsContent() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notFoundMessage, setNotFoundMessage] = useState<string | null>(null);

  const loadProduct = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    setNotFoundMessage(null);

    try {
      const response = await api.get<Product>(`/products/${id}`);
      setProduct(response.data);
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 404) {
        const message = extractErrorMessages(err)[0] ?? "Product not found";
        setNotFoundMessage(message);
        setProduct(null);
      } else {
        setError(extractErrorMessages(err).join(" "));
      }
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  async function handleToggleActive() {
    if (!product) return;
    setError(null);
    try {
      const response = await api.patch<Product>(`/products/${product.id}/toggle`);
      setProduct(response.data ?? { ...product, isActive: !product.isActive });
    } catch (err) {
      setError(extractErrorMessages(err).join(" "));
    }
  }

  if (loading) {
    return (
      <div className="max-w-2xl animate-pulse space-y-4">
        <div className="h-9 w-1/2 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-5 w-2/3 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-64 rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900" />
      </div>
    );
  }

  if (notFoundMessage) {
    return (
      <section className="flex flex-col gap-4 py-8">
        <h1 className="text-3xl font-bold text-brand">Product not found</h1>
        <p className="text-zinc-600 dark:text-zinc-400">{notFoundMessage}</p>
        <Link
          href="/products"
          className="font-medium text-brand underline transition-colors hover:text-brand-dark"
        >
          Back to products
        </Link>
      </section>
    );
  }

  if (error && !product) {
    return (
      <section className="flex flex-col gap-4 py-8">
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/60 dark:text-red-300"
        >
          {error}
        </div>
        <Link
          href="/products"
          className="font-medium text-brand underline transition-colors hover:text-brand-dark"
        >
          Back to products
        </Link>
      </section>
    );
  }

  if (!product) {
    return null;
  }

  const isLowStock = product.stock < 10;

  return (
    <section className="flex max-w-2xl flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-3xl font-bold text-brand">{product.name}</h1>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
              product.isActive
                ? "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300"
                : "bg-zinc-200 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200"
            }`}
          >
            {product.isActive ? "Active" : "Inactive"}
          </span>
          {isLowStock && (
            <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-700 dark:bg-red-900/40 dark:text-red-300">
              Low stock
            </span>
          )}
        </div>
        <p className="text-zinc-600 dark:text-zinc-400">
          {product.description ?? "No description"}
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/60 dark:text-red-300"
        >
          {error}
        </div>
      )}

      <div
        className={`flex flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 ${
          !product.isActive ? "opacity-75" : ""
        }`}
      >
        <p className="text-sm text-zinc-800 dark:text-zinc-200">
          <strong>ID:</strong> {product.id}
        </p>
        <p className="text-sm text-zinc-800 dark:text-zinc-200">
          <strong>Name:</strong> {product.name}
        </p>
        <p className="text-sm text-zinc-800 dark:text-zinc-200">
          <strong>Description:</strong> {product.description ?? "No description"}
        </p>
        <p className="text-sm text-zinc-800 dark:text-zinc-200">
          <strong>Price:</strong> ${Number(product.price).toFixed(2)}
        </p>
        <p className="text-sm text-zinc-800 dark:text-zinc-200">
          <strong>Stock:</strong> {product.stock}
        </p>
        <p className="text-sm text-zinc-800 dark:text-zinc-200">
          <strong>Category:</strong> {product.category}
        </p>
        <p className="text-sm text-zinc-800 dark:text-zinc-200">
          <strong>Status:</strong> {product.isActive ? "Active" : "Inactive"}
        </p>
        <p className="text-sm text-zinc-800 dark:text-zinc-200">
          <strong>Created At:</strong> {product.createdAt}
        </p>
        <p className="text-sm text-zinc-800 dark:text-zinc-200">
          <strong>Updated At:</strong> {product.updatedAt}
        </p>

        <div className="mt-2 flex flex-wrap gap-3">
          <Button variant="secondary" onClick={handleToggleActive}>
            Toggle Active
          </Button>

          <Link
            href={`/products/${product.id}/edit`}
            className="inline-flex items-center justify-center rounded-md bg-brand px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
          >
            Edit
          </Link>
        </div>
      </div>

      <PriceStockForm
        productId={product.id}
        initialPrice={product.price}
        initialStock={product.stock}
        onUpdated={loadProduct}
      />

      <div>
        <Link
          href="/products"
          className="inline-block font-medium text-brand underline transition-colors hover:text-brand-dark"
        >
          Back to products
        </Link>
      </div>
    </section>
  );
}

export default function ProductDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-2xl animate-pulse space-y-4">
          <div className="h-9 w-1/2 rounded bg-zinc-200 dark:bg-zinc-700" />
          <div className="h-64 rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900" />
        </div>
      }
    >
      <ProductDetailsContent />
    </Suspense>
  );
}
