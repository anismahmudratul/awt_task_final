"use client";

import { FormEvent, useState } from "react";
import { api, extractErrorMessages } from "@/lib/api";
import Button from "./Button";

type PriceStockFormProps = {
  productId: number;
  initialPrice: number | string;
  initialStock: number;
  onUpdated: () => Promise<void>;
};

export default function PriceStockForm({
  productId,
  initialPrice,
  initialStock,
  onUpdated,
}: PriceStockFormProps) {
  const [price, setPrice] = useState(String(initialPrice));
  const [stock, setStock] = useState(String(initialStock));
  const [errors, setErrors] = useState<string[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const priceInvalid = price.trim() === "" || Number(price) <= 0;
  const stockInvalid = stock.trim() === "" || Number(stock) < 0;

  const inputBase =
    "rounded-md border px-3 py-2 text-sm transition-colors bg-white text-zinc-900 focus:outline-none focus:ring-2 dark:bg-zinc-800 dark:text-zinc-100";
  const inputValid =
    "border-zinc-300 focus:border-brand focus:ring-brand/30 dark:border-zinc-700";
  const inputError =
    "border-red-500 focus:border-red-500 focus:ring-red-500/30 dark:border-red-500";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors([]);
    setMessage(null);
    setSubmitting(true);

    try {
      await api.patch(`/products/${productId}`, {
        price: Number(price),
        stock: Number(stock),
      });
      await onUpdated();
      setMessage("Price and stock updated.");
    } catch (error) {
      setErrors(extractErrorMessages(error));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
    >
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        Quick Update: Price &amp; Stock
      </h2>

      {errors.length > 0 && (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/60 dark:text-red-300"
        >
          <ul className="flex list-disc flex-col gap-1 pl-5">
            {errors.map((err, index) => (
              <li key={index}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {message && (
        <p className="text-sm font-medium text-green-700 dark:text-green-400">
          {message}
        </p>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label
            htmlFor="quick-price"
            className="text-sm font-medium text-zinc-700 dark:text-zinc-200"
          >
            Price
          </label>
          <input
            id="quick-price"
            type="number"
            step="any"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className={`${inputBase} ${priceInvalid ? inputError : inputValid}`}
            aria-invalid={priceInvalid}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="quick-stock"
            className="text-sm font-medium text-zinc-700 dark:text-zinc-200"
          >
            Stock
          </label>
          <input
            id="quick-stock"
            type="number"
            step="1"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className={`${inputBase} ${stockInvalid ? inputError : inputValid}`}
            aria-invalid={stockInvalid}
          />
        </div>
      </div>

      <div>
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? "Updating..." : "Update"}
        </Button>
      </div>
    </form>
  );
}
