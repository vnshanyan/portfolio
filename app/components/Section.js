import Reveal from "./Reveal";

// Consistent section wrapper: id anchor, heading, and animated content.
export default function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="border-t border-white/5">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <Reveal>
          {eyebrow && (
            <p className="mb-2 text-sm font-medium uppercase tracking-wider text-accent">
              {eyebrow}
            </p>
          )}
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {title}
          </h2>
        </Reveal>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
