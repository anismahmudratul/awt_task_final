import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex flex-col items-start gap-4 py-12">
      <h1 className="text-3xl font-bold text-brand">404 - Page Not Found</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        Sorry, the page or product you are looking for does not exist.
      </p>
      <div className="flex gap-4">
        <Link
          href="/"
          className="font-medium text-brand underline transition-colors hover:text-brand-dark"
        >
          Go home
        </Link>
        <Link
          href="/products"
          className="font-medium text-brand underline transition-colors hover:text-brand-dark"
        >
          Back to products
        </Link>
      </div>
    </section>
  );
}
