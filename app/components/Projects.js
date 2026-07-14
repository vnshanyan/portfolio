"use client";
import { useEffect, useState } from "react";
import Section from "./Section";
import { profile, featuredRepos } from "../data";

function RepoCard({ repo }) {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col rounded-xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-accent/50"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-white group-hover:text-accent">
          {repo.name}
        </h3>
        <span className="text-neutral-500 transition-transform group-hover:translate-x-0.5">
          ↗
        </span>
      </div>
      <p className="mt-2 flex-1 text-sm text-neutral-400">
        {repo.description || "No description provided."}
      </p>
      <div className="mt-4 flex items-center gap-4 text-xs text-neutral-500">
        {repo.language && (
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-accent" />
            {repo.language}
          </span>
        )}
        <span>★ {repo.stargazers_count}</span>
        {repo.forks_count > 0 && <span>⑂ {repo.forks_count}</span>}
      </div>
    </a>
  );
}

export default function Projects() {
  const [repos, setRepos] = useState([]);
  const [state, setState] = useState("loading"); // loading | ready | error

  useEffect(() => {
    const user = profile.githubUsername;
    if (!user) {
      setState("error");
      return;
    }

    fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=100`)
      .then((res) => {
        if (!res.ok) throw new Error("GitHub request failed");
        return res.json();
      })
      .then((data) => {
        let list = data.filter((r) => !r.fork);

        // Featured repos float to the top, in the order you listed them.
        const rank = (r) => {
          const idx = featuredRepos.indexOf(r.name);
          return idx === -1 ? Infinity : idx;
        };
        list.sort((a, b) => {
          const fa = rank(a);
          const fb = rank(b);
          if (fa !== fb) return fa - fb;
          return b.stargazers_count - a.stargazers_count;
        });

        setRepos(list.slice(0, 6));
        setState("ready");
      })
      .catch(() => setState("error"));
  }, []);

  return (
    <Section id="projects" eyebrow="From my GitHub" title="Projects">
      {state === "loading" && (
        <div className="grid gap-4 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-36 animate-pulse rounded-xl border border-white/10 bg-white/5"
            />
          ))}
        </div>
      )}

      {state === "error" && (
        <p className="text-neutral-400">
          Live projects will appear here once{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-accent">
            githubUsername
          </code>{" "}
          is set in{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5">app/data.js</code>.
          In the meantime, visit{" "}
          <a
            href={`https://github.com/${profile.githubUsername}`}
            className="text-accent hover:underline"
          >
            my GitHub
          </a>
          .
        </p>
      )}

      {state === "ready" && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            {repos.map((r) => (
              <RepoCard key={r.id} repo={r} />
            ))}
          </div>
          <div className="mt-6">
            <a
              href={`https://github.com/${profile.githubUsername}`}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-accent hover:underline"
            >
              See all repositories on GitHub →
            </a>
          </div>
        </>
      )}
    </Section>
  );
}
