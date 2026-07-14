import Section from "./Section";
import { skills, strengths, whyHire } from "../data";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="What I bring" title="Skills & why hire me">
      <div className="grid gap-8 md:grid-cols-2">
        {/* Technical skills */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-400">
            Technical skills
          </h3>
          <div className="space-y-5">
            {skills.map((s) => (
              <div key={s.group}>
                <p className="mb-2 text-sm text-neutral-400">{s.group}</p>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-sm text-neutral-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strengths */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-400">
            Strengths
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {strengths.map((st) => (
              <div
                key={st.title}
                className="rounded-lg border border-white/10 bg-white/5 p-4"
              >
                <p className="font-medium text-white">{st.title}</p>
                <p className="mt-1 text-sm text-neutral-400">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why hire me */}
      <div className="mt-8 rounded-xl border border-accent/20 bg-accent/5 p-6">
        <h3 className="mb-3 text-lg font-semibold text-white">Why hire me</h3>
        <ul className="space-y-2">
          {whyHire.map((reason, i) => (
            <li key={i} className="flex gap-3 text-neutral-200">
              <span className="mt-1 text-accent">✓</span>
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
