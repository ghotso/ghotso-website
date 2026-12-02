import { project } from './project';

export interface RepoStats {
  stars: number;
  forks: number;
  downloads: number;
  version: string;
  license: string;
}

// Used when the GitHub API is unreachable (offline build, rate limit), so the build never fails.
const FALLBACK: RepoStats = {
  stars: 30,
  forks: 4,
  downloads: 3891,
  version: 'v2.4.0',
  license: 'MIT',
};

const API = `https://api.github.com/repos/${project.owner}/${project.repo}`;

async function getJson<T>(url: string): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'ghotso-website-build',
  };
  // Provided in CI (pages.yml) to avoid the anonymous rate limit
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.json() as Promise<T>;
}

interface ApiRepo {
  stargazers_count: number;
  forks_count: number;
  license: { spdx_id: string } | null;
}

interface ApiRelease {
  tag_name: string;
  draft: boolean;
  prerelease: boolean;
  assets: { download_count: number }[];
}

let cached: Promise<RepoStats> | undefined;

// Fetched once per build; the page is regenerated daily by the scheduled Pages workflow.
export function getRepoStats(): Promise<RepoStats> {
  cached ??= (async () => {
    try {
      const [repo, releases] = await Promise.all([
        getJson<ApiRepo>(API),
        getJson<ApiRelease[]>(`${API}/releases?per_page=100`),
      ]);
      const latest = releases.find((r) => !r.draft && !r.prerelease);
      return {
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        downloads: releases.reduce(
          (sum, r) => sum + r.assets.reduce((s, a) => s + a.download_count, 0),
          0
        ),
        version: latest?.tag_name ?? FALLBACK.version,
        license: repo.license?.spdx_id ?? FALLBACK.license,
      };
    } catch (error) {
      console.warn('[github] using fallback stats:', (error as Error).message);
      return FALLBACK;
    }
  })();
  return cached;
}
