"use client";

import { FormEvent, useState } from "react";
import { api, extractErrorMessages } from "@/lib/api";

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
      className="flex flex-col gap-3 rounded-lg p-5 shadow-sm"
      style={{ border: "1px solid var(--color-border)", background: "var(--color-bg-card)" }}
    >
      <h2 className="text-lg font-semibold">Quick Update: Price &amp; Stock</h2>

      {errors.length > 0 && (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-700"
        >
          <ul className="list-disc pl-5 flex flex-col gap-1">
            {errors.map((err, index) => (
              <li key={index}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {message && <p className="text-sm text-green-700">{message}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <label htmlFor="quick-price" className="text-sm font-medium">
            Price
          </label>
          <input
            id="quick-price"
            type="number"
            step="any"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="rounded-md border px-3 py-2 text-sm"
            style={{ borderColor: "var(--color-border)" }}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="quick-stock" className="text-sm font-medium">
            Stock
          </label>
          <input
            id="quick-stock"
            type="number"
            step="1"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className="rounded-md border px-3 py-2 text-sm"
            style={{ borderColor: "var(--color-border)" }}
          />
        </div>
      </div>

      <div>
        <button
          type="submit"
          disabled={submitting}
          className="rounded-md px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
          style={{ background: "var(--color-primary)" }}
        >
          {submitting ? "Updating..." : "Update"}
        </button>
      </div>
    </form>
  );
}
