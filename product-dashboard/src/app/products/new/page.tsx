"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ProductForm, { ProductFormValues } from "@/custom_components/ProductForm";
import { api, extractErrorMessages } from "@/lib/api";

const initialValues: ProductFormValues = {
  name: "",
  description: "",
  price: "",
  stock: "",
  category: "",
  isActive: true,
};

export default function NewProductPage() {
  const router = useRouter();
  const [errors, setErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  async function handleCreate(values: ProductFormValues) {
    setErrors([]);
    setSubmitting(true);

    const payload: Record<string, unknown> = {
      name: values.name,
      price: Number(values.price),
      category: values.category,
      isActive: values.isActive,
    };

    if (values.description.trim() !== "") {
      payload.description = values.description.trim();
    }

    if (values.stock.trim() !== "") {
      payload.stock = Number(values.stock);
    }

    try {
      await api.post("/products", payload);
      router.push("/products");
    } catch (err) {
      setErrors(extractErrorMessages(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          Add Product
        </h1>
        <Link
          href="/products"
          className="text-sm font-medium text-brand underline transition-colors hover:text-brand-dark"
        >
          Back to products
        </Link>
      </div>

      <ProductForm
        initialValues={initialValues}
        onSubmit={handleCreate}
        submitLabel="Create Product"
        errors={errors}
        submitting={submitting}
      />
    </section>
  );
}
