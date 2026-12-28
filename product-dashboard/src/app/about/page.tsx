export default function AboutPage() {
  return (
    <section className="flex max-w-2xl flex-col gap-4">
      <h1 className="text-3xl font-bold text-brand">About</h1>
      <p className="leading-7 text-zinc-700 dark:text-zinc-300">
        Product Inventory Dashboard is a Next.js App Router application built for the
        Practical Next.js Lab Series. It demonstrates reusable components, TypeScript
        types, Tailwind CSS responsive design with dark mode, Axios API integration,
        and dynamic routes.
      </p>
      <div className="flex flex-col gap-2 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <p className="text-sm text-zinc-800 dark:text-zinc-200">
          <strong>Name:</strong> Anis Mahmud Ratul
        </p>
        <p className="text-sm text-zinc-800 dark:text-zinc-200">
          <strong>ID:</strong> [Your Student ID]
        </p>
      </div>
    </section>
  );
}
