import Link from "next/link";
import { mockProducts } from "@/data/products";

export default function HomePage() {
  const totalProducts = mockProducts.length;
  const activeProducts = mockProducts.filter((product) => product.isActive).length;
  const totalStock = mockProducts.reduce((sum, product) => sum + product.stock, 0);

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
