import { SiteHeader } from "./site-header";

/** Shared frame for the simple text pages (how it works, guarantee, FAQ, contact). */
export function ContentPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-[900px] px-5 pb-20 pt-14">
        <h1 className="text-[40px] font-black leading-tight">{title}</h1>
        {intro && <p className="mt-4 text-xl leading-relaxed text-muted">{intro}</p>}
        <div className="mt-10">{children}</div>
      </main>
    </>
  );
}

/** Numbered list of steps with a purple number circle. */
export function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="space-y-6">
      {steps.map((step, i) => (
        <li key={step.title} className="flex gap-5">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand text-xl font-bold">
            {i + 1}
          </span>
          <div>
            <h3 className="text-xl font-bold">{step.title}</h3>
            <p className="mt-1 text-[17px] leading-relaxed text-muted">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
