export default function AboutPage() {
  return (
    <section className="flex flex-col gap-4 max-w-2xl">
      <h1 className="text-3xl font-bold" style={{ color: "var(--color-primary)" }}>
        About
      </h1>
      <p className="text-zinc-700 leading-7">
        Product Inventory Dashboard is a Next.js App Router application built for Lab 01
        (Components and Routing). It demonstrates reusable components, TypeScript types,
        CSS Modules, dynamic routes, and shared layouts with client-side active navigation.
      </p>
      <div
        className="rounded-lg p-5 shadow-sm flex flex-col gap-2"
        style={{ border: "1px solid var(--color-border)", background: "var(--color-bg-card)" }}
      >
        <p>
          <strong>Name:</strong> Anis Mahmud Ratul
        </p>
        <p>
          <strong>ID:</strong> [Your Student ID]
        </p>
      </div>
    </section>
  );
}
