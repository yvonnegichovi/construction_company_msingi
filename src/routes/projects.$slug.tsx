import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { PageIntro } from "@/components/site/page-intro";
import { ProjectCard } from "@/components/site/project-card";
import { projects } from "@/lib/msingi-data";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((item) => item.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead({
          title: `${loaderData.title} (sample project)`,
          description: loaderData.description,
          path: `/projects/${loaderData.slug}`,
          image: loaderData.image,
        })
      : {},
  component: ProjectPage,
});

function ProjectPage() {
  const project = Route.useLoaderData();
  const [mainImage, ...otherImages] = project.gallery;
  const related = projects.filter((item) => item.slug !== project.slug).slice(0, 3);
  const facts = [
    ["Category", project.category],
    ["Location", `${project.town}, ${project.county}`],
    ["Status", project.status],
    ["Client", project.clientCategory],
    ["Start", project.startDate],
    ["Completion", project.completionDate],
  ] as const;

  return (
    <>
      <PageIntro title={project.title} description={project.description} />
      <div className="mx-auto max-w-[1280px] px-6 py-12 md:px-12 lg:py-16 xl:px-0">
        <p className="mb-6 border-l-4 border-[#D58A35] bg-[#fdf6ec] px-5 py-4 text-[#142B3B]">
          This is a sample project with stock photos. It was not built by a real company.
        </p>
        <img
          src={mainImage}
          alt=""
          width={1500}
          height={844}
          className="aspect-video w-full bg-[#e8e9e7] object-cover"
        />
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <section>
            <h2 className="text-2xl font-semibold text-[#142B3B]">Project details</h2>
            <dl className="mt-5 divide-y divide-[#d5dbdc] border-y border-[#d5dbdc]">
              {facts.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[7rem_1fr] gap-4 py-3.5">
                  <dt className="text-[#5b6870]">{label}</dt>
                  <dd className="font-medium text-[#142B3B]">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-[#142B3B]">Scope of work</h2>
            <ul className="mt-5 divide-y divide-[#d5dbdc] border-y border-[#d5dbdc]">
              {project.scope.map((item) => (
                <li key={item} className="py-3.5 text-[#142B3B]">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {otherImages.map((image) => (
            <img
              key={image}
              src={image}
              alt=""
              width={1200}
              height={800}
              loading="lazy"
              className="aspect-[3/2] w-full bg-[#e8e9e7] object-cover"
            />
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            to="/contact"
            className="bg-[#D58A35] px-6 py-4 text-sm font-semibold text-[#142B3B] hover:bg-[#e2a04f]"
          >
            Discuss a similar project
          </Link>
          <Link
            to="/projects"
            className="border border-[#142B3B] px-6 py-4 text-sm font-semibold text-[#142B3B]"
          >
            All projects
          </Link>
        </div>
        <section className="mt-20">
          <h2 className="text-2xl font-semibold text-[#142B3B]">More projects</h2>
          <div className="mt-6 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
