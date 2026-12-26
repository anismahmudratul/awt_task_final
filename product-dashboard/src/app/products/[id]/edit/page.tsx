"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import ProductForm, { ProductFormValues } from "@/custom_components/ProductForm";
import { api, extractErrorMessages } from "@/lib/api";
import { Product } from "@/types/product";

function EditProductContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params?.id;

  const [initialValues, setInitialValues] = useState<ProductFormValues | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [submitErrors, setSubmitErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!id) return;

    async function loadProduct() {
      setLoading(true);
      setLoadError(null);
      try {
        const response = await api.get<Product>(`/products/${id}`);
        const product = response.data;
        setInitialValues({
          name: product.name,
          description: product.description ?? "",
          price: String(product.price),
          stock: String(product.stock),
          category: product.category,
          isActive: product.isActive,
        });
      } catch (err) {
        setLoadError(extractErrorMessages(err).join(" "));
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  async function handleUpdate(values: ProductFormValues) {
    if (!id) return;
    setSubmitErrors([]);
    setSubmitting(true);

    const payload = {
      name: values.name,
      description: values.description.trim() === "" ? null : values.description.trim(),
      price: Number(values.price),
      stock: Number(values.stock),
      category: values.category,
      isActive: values.isActive,
    };

    try {
      await api.put(`/products/${id}`, payload);
      router.push(`/products/${id}`);
    } catch (err) {
      setSubmitErrors(extractErrorMessages(err));
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <p className="text-zinc-600">Loading...</p>;
  }

  if (loadError || !initialValues) {
    return (
      <section className="flex flex-col gap-4 py-8">
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-700"
        >
          {loadError ?? "Product not found."}
        </div>
        <Link
          href="/products"
          className="text-sm font-medium underline"
          style={{ color: "var(--color-primary)" }}
        >
          Back to products
        </Link>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold">Edit Product</h1>
        <Link
          href={`/products/${id}`}
          className="text-sm font-medium underline"
          style={{ color: "var(--color-primary)" }}
        >
          Back to product details
        </Link>
      </div>

      <ProductForm
        initialValues={initialValues}
        onSubmit={handleUpdate}
        submitLabel="Save Changes"
        errors={submitErrors}
        submitting={submitting}
      />
    </section>
  );
}

export default function EditProductPage() {
  return (
    <Suspense fallback={<p className="text-zinc-600">Loading...</p>}>
      <EditProductContent />
    </Suspense>
  );
}
