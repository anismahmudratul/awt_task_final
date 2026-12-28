"use client";

import { FormEvent, useState } from "react";
import Button from "./Button";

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
  const [touched, setTouched] = useState(false);

  const nameInvalid = touched && name.trim() === "";
  const priceInvalid = touched && (price.trim() === "" || Number(price) <= 0);
  const stockInvalid = touched && stock.trim() !== "" && Number(stock) < 0;
  const categoryInvalid = touched && category.trim() === "";

  const inputBase =
    "rounded-md border px-3 py-2 text-sm transition-colors bg-white text-zinc-900 focus:outline-none focus:ring-2 dark:bg-zinc-800 dark:text-zinc-100";
  const inputValid =
    "border-zinc-300 focus:border-brand focus:ring-brand/30 dark:border-zinc-700";
  const inputError =
    "border-red-500 focus:border-red-500 focus:ring-red-500/30 dark:border-red-500";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched(true);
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
      className="flex max-w-xl flex-col gap-4 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
    >
      {errors.length > 0 && (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/60 dark:text-red-300"
        >
          <ul className="flex list-disc flex-col gap-1 pl-5">
            {errors.map((message, index) => (
              <li key={index}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-col gap-1">
        <label
          htmlFor="product-name"
          className="text-sm font-medium text-zinc-700 dark:text-zinc-200"
        >
          Name
        </label>
        <input
          id="product-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={`${inputBase} ${nameInvalid ? inputError : inputValid}`}
          placeholder="e.g. iPhone 20 pro max"
          aria-invalid={nameInvalid}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="product-description"
          className="text-sm font-medium text-zinc-700 dark:text-zinc-200"
        >
          Description (optional)
        </label>
        <textarea
          id="product-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className={`${inputBase} ${inputValid}`}
          placeholder="Optional product description"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="product-price"
          className="text-sm font-medium text-zinc-700 dark:text-zinc-200"
        >
          Price
        </label>
        <input
          id="product-price"
          type="number"
          step="any"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className={`${inputBase} ${priceInvalid ? inputError : inputValid}`}
          placeholder="e.g. 1299.99"
          aria-invalid={priceInvalid}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="product-stock"
          className="text-sm font-medium text-zinc-700 dark:text-zinc-200"
        >
          Stock (optional)
        </label>
        <input
          id="product-stock"
          type="number"
          step="1"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className={`${inputBase} ${stockInvalid ? inputError : inputValid}`}
          placeholder="e.g. 100"
          aria-invalid={stockInvalid}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="product-category"
          className="text-sm font-medium text-zinc-700 dark:text-zinc-200"
        >
          Category
        </label>
        <input
          id="product-category"
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={`${inputBase} ${categoryInvalid ? inputError : inputValid}`}
          placeholder="e.g. Electronics"
          aria-invalid={categoryInvalid}
        />
      </div>

      <label
        htmlFor="product-active"
        className="flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-200"
      >
        <input
          id="product-active"
          type="checkbox"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
          className="h-4 w-4 rounded border-zinc-300 text-brand focus:ring-brand dark:border-zinc-600"
        />
        Active
      </label>

      <Button type="submit" variant="primary" disabled={submitting}>
        {submitting ? "Saving..." : submitLabel}
      </Button>
    </form>
  );
}
