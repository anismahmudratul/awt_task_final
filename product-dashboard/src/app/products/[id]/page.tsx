"use client";

import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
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
    return <p className="text-zinc-600">Loading...</p>;
  }

  if (notFoundMessage) {
    return (
      <section className="flex flex-col gap-4 py-8">
        <h1 className="text-3xl font-bold" style={{ color: "var(--color-primary)" }}>
          Product not found
        </h1>
        <p className="text-zinc-600">{notFoundMessage}</p>
        <Link href="/products" className="font-medium underline" style={{ color: "var(--color-primary)" }}>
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
          className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
        <Link href="/products" className="font-medium underline" style={{ color: "var(--color-primary)" }}>
          Back to products
        </Link>
      </section>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <section className="flex flex-col gap-6 max-w-2xl">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold" style={{ color: "var(--color-primary)" }}>
          {product.name}
        </h1>
        <p className="text-zinc-600">{product.description ?? "No description"}</p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <div
        className="rounded-lg p-6 shadow-sm flex flex-col gap-3"
        style={{ border: "1px solid var(--color-border)", background: "var(--color-bg-card)" }}
      >
        <p>
          <strong>ID:</strong> {product.id}
        </p>
        <p>
          <strong>Name:</strong> {product.name}
        </p>
        <p>
          <strong>Description:</strong> {product.description ?? "No description"}
        </p>
        <p>
          <strong>Price:</strong> ${Number(product.price).toFixed(2)}
        </p>
        <p>
          <strong>Stock:</strong> {product.stock}
        </p>
        <p>
          <strong>Category:</strong> {product.category}
        </p>
        <p>
          <strong>Status:</strong> {product.isActive ? "Active" : "Inactive"}
        </p>
        <p>
          <strong>Created At:</strong> {product.createdAt}
        </p>
        <p>
          <strong>Updated At:</strong> {product.updatedAt}
        </p>

        <div className="mt-2 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleToggleActive}
            className="rounded-md border px-3 py-1.5 text-sm font-medium"
            style={{ borderColor: "var(--color-border)" }}
          >
            Toggle Active
          </button>

          <Link
            href={`/products/${product.id}/edit`}
            className="rounded-md px-3 py-1.5 text-sm font-medium text-white"
            style={{ background: "var(--color-primary)" }}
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
          className="inline-block font-medium underline"
          style={{ color: "var(--color-primary)" }}
        >
          Back to products
        </Link>
      </div>
    </section>
  );
}

export default function ProductDetailsPage() {
  return (
    <Suspense fallback={<p className="text-zinc-600">Loading...</p>}>
      <ProductDetailsContent />
    </Suspense>
  );
}
