export function ManagementPage({
  title,
  description,
  items,
}: {
  title: string;
  description: string;
  items: string[];
}) {
  return (
    <main className="p-4 sm:p-8">
      <h1 className="text-3xl font-semibold">{title}</h1>
      <p className="mt-2 text-slate-500">{description}</p>
      <div className="mt-7 grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <section className="rounded-2xl border bg-white p-5 dark:bg-slate-900" key={item}>
            <h2 className="font-semibold">{item}</h2>
            <p className="mt-2 text-sm text-slate-500">
              Static management controls and status information for {item.toLowerCase()}.
            </p>
            <button className="mt-4 rounded-xl border px-3 py-2 text-sm font-semibold text-emerald-700">
              Manage
            </button>
          </section>
        ))}
      </div>
    </main>
  );
}
