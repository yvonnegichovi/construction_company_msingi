import { Link } from "@tanstack/react-router";

import type { Project } from "@/lib/msingi-data";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative">
      <div className="overflow-hidden bg-[#e8e9e7]">
        <img
          loading="lazy"
          src={project.image}
          alt=""
          width={1100}
          height={825}
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
      <p className="mt-5 text-sm text-[#9a5a14]">
        {project.category} in {project.county} · {project.status}
      </p>
      <h3 className="mt-1.5 text-xl font-semibold text-[#142B3B]">
        <Link
          to="/projects/$slug"
          params={{ slug: project.slug }}
          className="after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-[#5b6870]">Sample project</p>
    </article>
  );
}
