import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex flex-col items-start gap-4 py-12">
      <h1 className="text-3xl font-bold" style={{ color: "var(--color-primary)" }}>
        404 - Page Not Found
      </h1>
      <p className="text-zinc-600">
        Sorry, the page or product you are looking for does not exist.
      </p>
      <div className="flex gap-4">
        <Link
          href="/"
          className="font-medium underline"
          style={{ color: "var(--color-primary)" }}
        >
          Go home
        </Link>
        <Link
          href="/products"
          className="font-medium underline"
          style={{ color: "var(--color-primary)" }}
        >
          Back to products
        </Link>
      </div>
    </section>
  );
}
