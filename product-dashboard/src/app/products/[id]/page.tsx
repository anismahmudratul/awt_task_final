import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { mockProducts } from "@/data/products";

async function ProductDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = mockProducts.find((item) => String(item.id) === id);

  if (!product) {
    notFound();
  }

  return (
    <section className="flex flex-col gap-6 max-w-2xl">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold" style={{ color: "var(--color-primary)" }}>
          {product.name}
        </h1>
        <p className="text-zinc-600">{product.description ?? "No description"}</p>
      </div>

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
      </div>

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

export default function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p>Loading product details...</p>}>
      <ProductDetailsContent params={params} />
    </Suspense>
  );
}
