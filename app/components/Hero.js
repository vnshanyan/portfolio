import { profile } from "../data";

export default function Hero() {
  return (
    <section id="about" className="relative overflow-hidden">
      {/* soft accent glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl"
      />
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-6 py-20 md:grid-cols-[1.4fr_1fr] md:py-28">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {profile.location} · Open to opportunities
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Hi, I&apos;m {profile.name.split(" ")[0]}.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-neutral-300">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-neutral-950 transition-colors hover:bg-accent-soft"
            >
              View my work
            </a>
            <a
              href={profile.resume}
              className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-accent hover:text-accent"
            >
              Download résumé
            </a>
            <a
              href="#contact"
              className="rounded-lg px-5 py-2.5 text-sm font-medium text-neutral-300 transition-colors hover:text-white"
            >
              Get in touch →
            </a>
          </div>

          <div className="mt-8 space-y-3 text-neutral-400">
            {profile.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        <div className="mx-auto">
          <div className="relative aspect-square w-56 overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:w-64">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.photo}
              alt={profile.name}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
