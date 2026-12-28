import Link from "next/link";
import RenderInfo from "@/custom_components/RenderInfo";
import { api, extractErrorMessages } from "@/lib/api";
import { Product } from "@/types/product";

async function getCachedProducts(): Promise<{
  products: Product[];
  error: string | null;
  renderedAt: string;
}> {
  "use cache";

  let products: Product[] = [];
  let error: string | null = null;
  const renderedAt = new Date().toLocaleTimeString();

  try {
    const response = await api.get<Product[]>("/products");
    products = Array.isArray(response.data) ? response.data : [];
  } catch (err) {
    error = extractErrorMessages(err).join(" ");
  }

  return { products, error, renderedAt };
}

export default async function SsgPage() {
  const { products, error, renderedAt } = await getCachedProducts();

  return (
    <section className="flex flex-col gap-6 py-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-brand">
          SSG: Static Site Generation
        </h1>
        <Link
          href="/rendering"
          className="text-sm font-medium text-brand underline transition-colors hover:text-brand-dark"
        >
          Back to rendering overview
        </Link>
      </div>

      <RenderInfo label="SSG (Static Site Generation - Cached)" renderedAt={renderedAt} />

      {error && (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/60 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {!error && products.length === 0 && (
        <p className="text-zinc-600 dark:text-zinc-400">No products yet</p>
      )}

      {!error && products.length > 0 && (
        <ul className="flex flex-col gap-2 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          {products.map((product) => (
            <li
              key={product.id}
              className="border-b border-zinc-100 py-1.5 text-sm last:border-b-0 dark:border-zinc-800"
            >
              {product.name}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
