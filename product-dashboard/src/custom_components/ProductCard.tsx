import Link from "next/link";
import { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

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
  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{product.name}</h2>
      <p>
        Category:{" "}
        <Link
          href={`/products/category/${encodeURIComponent(product.category)}`}
          className="underline"
        >
          {product.category}
        </Link>
      </p>
      <p>Price: ${Number(product.price).toFixed(2)}</p>
      <p>Stock: {product.stock}</p>
      <p>{product.description ?? "No description"}</p>
      <p>Status: {product.isActive ? "Active" : "Inactive"}</p>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Link
          href={`/products/${product.id}`}
          className="text-sm font-medium underline"
          style={{ color: "var(--color-primary)" }}
        >
          View details
        </Link>

        {onToggleActive && (
          <button
            type="button"
            onClick={() => onToggleActive(product.id)}
            className="rounded-md border px-2.5 py-1 text-xs font-medium"
            style={{ borderColor: "var(--color-border)" }}
          >
            Toggle Active
          </button>
        )}

        {onDelete && (
          <button
            type="button"
            onClick={() => onDelete(product.id)}
            className="rounded-md border border-red-300 px-2.5 py-1 text-xs font-medium text-red-700"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
