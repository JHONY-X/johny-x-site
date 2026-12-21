"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { Icon } from "@/components/Icons";

const CACHE_KEY = "jhony_x_github_cache_v1";
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

export function GitHubActivity() {
  const [state, setState] = useState({
    loading: true,
    error: null,
    profile: null,
    repos: [],
  });

  useEffect(() => {
    let active = true;

    async function loadGitHub() {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (Date.now() - cached.timestamp < CACHE_TTL_MS) {
            if (active) {
              setState({
                loading: false,
                error: null,
                profile: cached.profile,
                repos: cached.repos,
              });
            }
            return;
          }
        }
      } catch {
        // Ignore storage errors
      }

      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`${PROFILE.githubApiUrl}`, {
            headers: { Accept: "application/vnd.github+json" },
          }),
          fetch(
            `${PROFILE.githubApiUrl}/repos?sort=updated&per_page=6&type=owner`,
            {
              headers: { Accept: "application/vnd.github+json" },
            }
          ),
        ]);

        if (profileRes.status === 403 || reposRes.status === 403) {
          throw new Error("rate_limit");
        }
        if (!profileRes.ok || !reposRes.ok) {
          throw new Error("fetch_failed");
        }

        const profileData = await profileRes.json();
        const reposData = await reposRes.json();

        const normalizedProfile = {
          publicRepos: profileData.public_repos ?? 0,
          followers: profileData.followers ?? 0,
          following: profileData.following ?? 0,
          htmlUrl: profileData.html_url || PROFILE.github,
        };

        const normalizedRepos = Array.isArray(reposData)
          ? reposData.map((repo) => ({
              id: repo.id,
              name: repo.name,
              description: repo.description || "No description provided.",
              language: repo.language || "Mixed",
              stars: repo.stargazers_count ?? 0,
              forks: repo.forks_count ?? 0,
              updatedAt: repo.updated_at,
              htmlUrl: repo.html_url,
            }))
          : [];

        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
              timestamp: Date.now(),
              profile: normalizedProfile,
              repos: normalizedRepos,
            })
          );
        } catch {
          // Ignore storage quota errors
        }

        if (active) {
          setState({
            loading: false,
            error: null,
            profile: normalizedProfile,
            repos: normalizedRepos,
          });
        }
      } catch (err) {
        if (active) {
          setState({
            loading: false,
            error:
              err.message === "rate_limit"
                ? "GitHub API rate limit reached temporarily. Visit the profile directly below."
                : "Could not load live GitHub data right now. Visit the profile directly below.",
            profile: null,
            repos: [],
          });
        }
      }
    }

    loadGitHub();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      aria-labelledby="github-heading"
      className="border-b border-[#202b25] bg-[#0d1210]/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-xs font-medium tracking-[0.16em] text-[#00e676]">
              LIVE FEED // GITHUB
            </p>
            <h2
              id="github-heading"
              className="font-heading mt-2 text-2xl font-bold tracking-tight text-[#f1f5f2] sm:text-3xl"
            >
              Recent Public Repositories
            </h2>
          </div>

          <div className="flex items-center gap-4">
            {state.profile && (
              <div className="font-mono-tech flex items-center gap-4 rounded-lg border border-[#202b25] bg-[#111915] px-3.5 py-2 text-xs text-[#929d97]">
                <span>
                  <strong className="text-[#f1f5f2]">
                    {state.profile.publicRepos}
                  </strong>{" "}
                  repos
                </span>
                <span className="text-[#202b25]" aria-hidden="true">
                  |
                </span>
                <span>
                  <strong className="text-[#f1f5f2]">
                    {state.profile.followers}
                  </strong>{" "}
                  followers
                </span>
              </div>
            )}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#00e676] transition-colors hover:text-[#34f093]"
            >
              <span>@{PROFILE.githubUsername}</span>
              <Icon name="external" className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {state.loading && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="h-36 animate-pulse rounded-xl border border-[#202b25] bg-[#111915] p-5"
              >
                <div className="h-4 w-2/3 rounded bg-[#202b25]" />
                <div className="mt-3 h-3 w-full rounded bg-[#202b25]/70" />
                <div className="mt-2 h-3 w-4/5 rounded bg-[#202b25]/70" />
              </div>
            ))}
          </div>
        )}

        {!state.loading && state.error && (
          <div className="rounded-xl border border-[#202b25] bg-[#111915] p-6 text-sm text-[#929d97]">
            <p>{state.error}</p>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 font-medium text-[#00e676] hover:underline"
            >
              <Icon name="github" className="h-4 w-4" />
              <span>Open github.com/{PROFILE.githubUsername}</span>
            </a>
          </div>
        )}

        {!state.loading && !state.error && state.repos.length > 0 && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {state.repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-[#202b25] bg-[#111915] p-5 transition-colors hover:border-[#00e676]/45"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-mono-tech truncate text-sm font-semibold text-[#f1f5f2] transition-colors group-hover:text-[#00e676]">
                      {repo.name}
                    </h3>
                    <Icon
                      name="external"
                      className="h-3.5 w-3.5 shrink-0 text-[#929d97] transition-colors group-hover:text-[#00e676]"
                    />
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#929d97]">
                    {repo.description}
                  </p>
                </div>

                <div className="font-mono-tech mt-4 flex items-center justify-between gap-2 border-t border-[#202b25] pt-3 text-[11px] text-[#929d97]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#00bfa5]" />
                    {repo.language}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Icon name="star" className="h-3 w-3" />
                      {repo.stars}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Icon name="fork" className="h-3 w-3" />
                      {repo.forks}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
