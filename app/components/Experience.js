import Section from "./Section";
import Reveal from "./Reveal";
import { experience } from "../data";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Career" title="Experience">
      <ol className="relative space-y-8 border-l border-white/10 pl-6">
        {experience.map((job, i) => (
          <Reveal as="li" key={i} className="relative">
            <span className="absolute -left-[1.65rem] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-neutral-950" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-lg font-semibold text-white">
                {job.role} <span className="text-neutral-400">· {job.company}</span>
              </h3>
              <span className="text-sm text-neutral-500">{job.period}</span>
            </div>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-neutral-300 marker:text-accent">
              {job.points.map((pt, j) => (
                <li key={j}>{pt}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
