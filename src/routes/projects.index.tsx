import { createFileRoute, Link } from "@tanstack/react-router";

import { PageIntro } from "@/components/site/page-intro";
import { ProjectCard } from "@/components/site/project-card";
import {
  counties,
  filterProjects,
  projectCategories,
  projects,
  projectStatuses,
} from "@/lib/msingi-data";
import { pageHead } from "@/lib/site";

interface ProjectSearch {
  q?: string;
  category?: string;
  county?: string;
  status?: string;
}

function pick(value: unknown, options: readonly string[]) {
  return typeof value === "string" && options.slice(1).includes(value) ? value : undefined;
}

export const Route = createFileRoute("/projects/")({
  validateSearch: (search: Record<string, unknown>): ProjectSearch => {
    const q = typeof search["q"] === "string" && search["q"] ? search["q"] : undefined;
    const category = pick(search["category"], projectCategories);
    const county = pick(search["county"], counties);
    const status = pick(search["status"], projectStatuses);
    return {
      ...(q && { q }),
      ...(category && { category }),
      ...(county && { county }),
      ...(status && { status }),
    };
  },
  head: () =>
    pageHead({
      title: "Projects",
      description:
        "Browse sample residential, commercial, institutional and infrastructure projects. A demonstration website.",
      path: "/projects",
    }),
  component: ProjectsPage,
});

const fieldClass =
  "mt-2 h-12 w-full border border-[#8b989e] bg-white px-3 text-base text-[#142B3B]";

function ProjectsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const results = filterProjects(projects, {
    search: search.q ?? "",
    category: search.category ?? projectCategories[0],
    county: search.county ?? counties[0],
    status: search.status ?? projectStatuses[0],
  });

  const update = (key: keyof ProjectSearch, value: string) =>
    void navigate({
      search: (previous) => ({ ...previous, [key]: value }),
      replace: true,
      resetScroll: false,
    });

  const selects = [
    { key: "category", label: "Category", options: projectCategories, value: search.category },
    { key: "county", label: "County", options: counties, value: search.county },
    { key: "status", label: "Status", options: projectStatuses, value: search.status },
  ] as const;

  return (
    <>
      <PageIntro
        title="Projects"
        description="Sample projects that show how completed and ongoing work can be presented. None of them are real."
      />
      <section className="mx-auto max-w-[1280px] px-6 py-12 md:px-12 lg:py-16 xl:px-0">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-sm font-semibold text-[#142B3B]">
            Search
            <input
              type="search"
              value={search.q ?? ""}
              onChange={(event) => update("q", event.target.value)}
              placeholder="Name or town"
              className={fieldClass}
            />
          </label>
          {selects.map(({ key, label, options, value }) => (
            <label key={key} className="text-sm font-semibold text-[#142B3B]">
              {label}
              <select
                value={value ?? options[0]}
                onChange={(event) => update(key, event.target.value)}
                className={fieldClass}
              >
                {options.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <p className="mt-8 text-sm text-[#5b6870]" aria-live="polite">
          {results.length} {results.length === 1 ? "project" : "projects"}
        </p>
        {results.length > 0 ? (
          <div className="mt-5 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="mt-5 border border-[#d5dbdc] p-8">
            <p className="text-lg font-semibold text-[#142B3B]">No projects match these filters.</p>
            <Link
              to="/projects"
              search={{}}
              className="mt-3 inline-block font-semibold text-[#9a5a14] underline underline-offset-4"
            >
              Clear filters
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
