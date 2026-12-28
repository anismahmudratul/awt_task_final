type RenderInfoProps = {
  label: string;
  renderedAt?: string;
};

export default function RenderInfo({ label, renderedAt }: RenderInfoProps) {
  const displayTime = renderedAt ?? new Date().toLocaleTimeString();

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 text-sm shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <p className="font-semibold text-brand">{label}</p>
      <p className="mt-1 text-zinc-600 dark:text-zinc-400">
        Rendered at: <span className="font-mono">{displayTime}</span>
      </p>
    </div>
  );
}
