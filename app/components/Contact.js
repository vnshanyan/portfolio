import Section from "./Section";
import { profile } from "../data";

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Say hello" title="Let's work together">
      <p className="max-w-xl text-neutral-300">
        Whether it&apos;s a role, a project, or just a chat about data and AI —
        I&apos;d love to hear from you. The quickest way to reach me is by email.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-neutral-950 transition-colors hover:bg-accent-soft"
        >
          Email me
        </a>
        {profile.linkedin && (
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-accent hover:text-accent"
          >
            LinkedIn
          </a>
        )}
        {profile.githubUsername && (
          <a
            href={`https://github.com/${profile.githubUsername}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-accent hover:text-accent"
          >
            GitHub
          </a>
        )}
      </div>

      <p className="mt-6 text-sm text-neutral-500">
        Or reach me directly at{" "}
        <a href={`mailto:${profile.email}`} className="text-accent hover:underline">
          {profile.email}
        </a>
      </p>
    </Section>
  );
}
