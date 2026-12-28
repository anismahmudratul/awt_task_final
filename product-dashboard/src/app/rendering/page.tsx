import Link from "next/link";

const strategies = [
  {
    href: "/rendering/csr",
    title: "CSR (Client-Side Rendering)",
    description:
      "Fetches product data in the browser using Axios after the page loads.",
  },
  {
    href: "/rendering/ssr",
    title: "SSR (Server-Side Rendering)",
    description:
      "Fetches product data on the server with Axios on every incoming request.",
  },
  {
    href: "/rendering/ssg",
    title: "SSG (Static Site Generation)",
    description:
      "Fetches product data on the server with Axios using build-time caching.",
  },
];

export default function RenderingPage() {
  return (
    <section className="flex flex-col gap-6 py-4">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-brand">
          Rendering Strategies: CSR, SSR &amp; SSG
        </h1>
        <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">
          Compare how the same product inventory data from the API on port 4000 is
          rendered using Client-Side Rendering, Server-Side Rendering, and Static
          Site Generation.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {strategies.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-col gap-2 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm transition-colors hover:border-brand dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-brand"
          >
            <h2 className="text-lg font-bold text-brand">{item.title}</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {item.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
