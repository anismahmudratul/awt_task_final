"use client";

import { FormEvent, useState } from "react";

export type ProductFormValues = {
  name: string;
  description: string;
  price: string;
  stock: string;
  category: string;
  isActive: boolean;
};

type ProductFormProps = {
  initialValues: ProductFormValues;
  onSubmit: (values: ProductFormValues) => Promise<void>;
  submitLabel?: string;
  errors?: string[];
  submitting?: boolean;
};

export default function ProductForm({
  initialValues,
  onSubmit,
  submitLabel = "Save Product",
  errors = [],
  submitting = false,
}: ProductFormProps) {
  const [name, setName] = useState(initialValues.name);
  const [description, setDescription] = useState(initialValues.description);
  const [price, setPrice] = useState(initialValues.price);
  const [stock, setStock] = useState(initialValues.stock);
  const [category, setCategory] = useState(initialValues.category);
  const [isActive, setIsActive] = useState(initialValues.isActive);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onSubmit({
      name,
      description,
      price,
      stock,
      category,
      isActive,
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 max-w-xl rounded-lg p-6 shadow-sm"
      style={{ border: "1px solid var(--color-border)", background: "var(--color-bg-card)" }}
    >
      {errors.length > 0 && (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-700"
        >
          <ul className="list-disc pl-5 flex flex-col gap-1">
            {errors.map((message, index) => (
              <li key={index}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-col gap-1">
        <label htmlFor="product-name" className="text-sm font-medium">
          Name
        </label>
        <input
          id="product-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-md border px-3 py-2 text-sm"
          style={{ borderColor: "var(--color-border)" }}
          placeholder="e.g. iPhone 20 pro max"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="product-description" className="text-sm font-medium">
          Description (optional)
        </label>
        <textarea
          id="product-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="rounded-md border px-3 py-2 text-sm"
          style={{ borderColor: "var(--color-border)" }}
          placeholder="Optional product description"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="product-price" className="text-sm font-medium">
          Price
        </label>
        <input
          id="product-price"
          type="number"
          step="any"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="rounded-md border px-3 py-2 text-sm"
          style={{ borderColor: "var(--color-border)" }}
          placeholder="e.g. 1299.99"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="product-stock" className="text-sm font-medium">
          Stock (optional)
        </label>
        <input
          id="product-stock"
          type="number"
          step="1"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className="rounded-md border px-3 py-2 text-sm"
          style={{ borderColor: "var(--color-border)" }}
          placeholder="e.g. 100"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="product-category" className="text-sm font-medium">
          Category
        </label>
        <input
          id="product-category"
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-md border px-3 py-2 text-sm"
          style={{ borderColor: "var(--color-border)" }}
          placeholder="e.g. Electronics"
        />
      </div>

      <label className="flex items-center gap-2 text-sm font-medium">
        <input
          id="product-active"
          type="checkbox"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
        />
        Active
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="rounded-md px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
        style={{ background: "var(--color-primary)" }}
      >
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
