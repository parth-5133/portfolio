import { ArrowUpRight, ExternalLink } from 'lucide-react';
import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const showOrg =
    project.organization !== 'Independent Project' &&
    project.organization !== 'Parth Patel';

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#C6C6C6] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#EA6C11] hover:shadow-xl dark:border-white/15 dark:bg-[#141B24] dark:hover:border-[#F97316]">
      {/* Preview Area */}
      <div className="relative aspect-[16/10] overflow-hidden border-b border-black/10 dark:border-white/10">
        <span className="absolute left-3 top-3 z-10 inline-flex items-center rounded bg-[#141819]/80 px-2.5 py-1 font-mono text-[11px] font-semibold text-white ring-1 ring-white/15 backdrop-blur-sm">
          {project.badge}
        </span>
        <span className="absolute right-3 top-3 z-10 inline-flex items-center rounded bg-[#EA6C11] px-2 py-1 font-mono text-[11px] font-semibold text-white">
          {project.year}
        </span>

        <div
          className={`flex h-full w-full flex-col justify-between bg-gradient-to-br ${project.mockup.gradient} p-5 pt-13 text-slate-50 transition-transform duration-500 group-hover:scale-[1.03]`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex gap-1.5">
              <i className="h-2 w-2 rounded-full bg-white/30" />
              <i className="h-2 w-2 rounded-full bg-white/30" />
              <i className="h-2 w-2 rounded-full bg-white/30" />
            </span>
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-white uppercase">
              {project.mockup.tag}
            </span>
          </div>

          <div className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/10 px-3.5 py-3 backdrop-blur-md">
            <span className="material-symbols-outlined text-[28px] text-white">
              {project.mockup.icon}
            </span>
            <div className="min-w-0">
              <div className="truncate font-['Space_Grotesk',sans-serif] text-[15px] font-bold leading-tight text-white">
                {project.mockup.title}
              </div>
              <div className="mt-0.5 truncate font-mono text-[11px] text-white/75">
                {project.mockup.subtitle}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#EA6C11] uppercase dark:text-[#F97316]">
          {project.categoryLabel}
          {showOrg ? ` · ${project.organization}` : ''}
        </div>

        <h2 className="mb-2.5 font-['Space_Grotesk',sans-serif] text-xl font-bold leading-snug text-[#141819] dark:text-[#F8FAFC]">
          {project.title}
        </h2>

        <p className="mb-4 flex-1 text-sm leading-relaxed text-[#454747] dark:text-[#CBD5E1]">
          {project.summary}
        </p>

        {/* Mini Metrics */}
        <div className="mb-3.5 flex gap-5 border-y border-dashed border-black/10 py-2.5 dark:border-white/10">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <strong className="font-['Space_Grotesk',sans-serif] text-sm text-[#141819] dark:text-[#F8FAFC]">
                {metric.value}
              </strong>
              <span className="font-mono text-[10px] tracking-wide text-[#5D5F5F] uppercase dark:text-[#94A3B8]">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        {/* Stack Tags */}
        <div className="mb-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded border border-black/10 bg-[#F5F3EC] px-2 py-0.5 font-mono text-[11px] text-[#454747] dark:border-white/10 dark:bg-[#111720] dark:text-[#CBD5E1]"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 4 && (
            <span className="rounded border border-black/10 bg-[#F5F3EC] px-2 py-0.5 font-mono text-[11px] text-[#5D5F5F] dark:border-white/10 dark:bg-[#111720] dark:text-[#94A3B8]">
              +{project.stack.length - 4}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-[#C6C6C6] bg-white px-3.5 py-2.5 text-[13px] font-semibold text-[#141819] transition-colors hover:border-[#EA6C11] hover:bg-[#EA6C11] hover:text-white dark:border-white/15 dark:bg-[#1A222D] dark:text-[#F8FAFC] dark:hover:border-[#F97316] dark:hover:bg-[#F97316]"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open Live Website"
              aria-label={`Open ${project.title}`}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#C6C6C6] bg-white text-[#454747] transition-colors hover:border-[#EA6C11] hover:text-[#EA6C11] dark:border-white/15 dark:bg-[#1A222D] dark:text-[#CBD5E1] dark:hover:border-[#F97316] dark:hover:text-[#F97316]"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
