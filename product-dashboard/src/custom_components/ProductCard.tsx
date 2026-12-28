import Link from "next/link";
import { Product } from "@/types/product";
import Button from "./Button";

type ProductCardProps = {
  product: Product;
  onToggleActive?: (id: number) => void;
  onDelete?: (id: number) => void;
};

export default function ProductCard({
  product,
  onToggleActive,
  onDelete,
}: ProductCardProps) {
  const isLowStock = product.stock < 10;

  return (
    <div
      className={`flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 ${
        !product.isActive ? "opacity-60" : ""
      }`}
    >
      <div className="space-y-2">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h2 className="text-lg font-bold text-brand">{product.name}</h2>
          <div className="flex flex-wrap gap-1.5">
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                product.isActive
                  ? "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300"
                  : "bg-zinc-200 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200"
              }`}
            >
              {product.isActive ? "Active" : "Inactive"}
            </span>
            {isLowStock && (
              <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-700 dark:bg-red-900/40 dark:text-red-300">
                Low stock
              </span>
            )}
          </div>
        </div>

        <p className="text-sm text-zinc-700 dark:text-zinc-300">
          Category:{" "}
          <Link
            href={`/products/category/${encodeURIComponent(product.category)}`}
            className="font-medium underline transition-colors hover:text-brand"
          >
            {product.category}
          </Link>
        </p>

        <p className="text-sm text-zinc-700 dark:text-zinc-300">
          Price: <span className="font-semibold">${Number(product.price).toFixed(2)}</span>
        </p>

        <p className="text-sm text-zinc-700 dark:text-zinc-300">
          Stock: <span className="font-semibold">{product.stock}</span>
        </p>

        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {product.description ?? "No description"}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 pt-2">
        <Link
          href={`/products/${product.id}`}
          className="mr-auto text-sm font-medium text-brand underline transition-colors hover:text-brand-dark"
        >
          View details
        </Link>

        {onToggleActive && (
          <Button
            variant="secondary"
            onClick={() => onToggleActive(product.id)}
            className="px-2.5 py-1 text-xs"
          >
            Toggle Active
          </Button>
        )}

        {onDelete && (
          <Button
            variant="danger"
            onClick={() => onDelete(product.id)}
            className="px-2.5 py-1 text-xs"
          >
            Delete
          </Button>
        )}
      </div>
    </div>
  );
}
