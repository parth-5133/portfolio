import { useEffect } from 'react';
import { CheckCircle2, ExternalLink, X } from 'lucide-react';
import type { Project } from '../data/projects';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-[#0f172a]/60 p-4 backdrop-blur-md dark:bg-[#050708]/80"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-[800px] overflow-y-auto rounded-2xl border border-[#C6C6C6] bg-white p-6 shadow-2xl sm:p-7 dark:border-white/15 dark:bg-[#141B24]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white/95 text-[#454747] shadow-md transition-colors hover:border-[#EA6C11] hover:text-[#EA6C11] dark:border-white/15 dark:bg-[#1A222D] dark:text-[#CBD5E1] dark:hover:border-[#F97316] dark:hover:text-[#F97316]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Compact Mockup Banner */}
        <div
          className={`mb-5 flex aspect-[16/6.5] w-full flex-col justify-between overflow-hidden rounded-xl border border-black/10 bg-gradient-to-br ${project.mockup.gradient} p-5 text-white dark:border-white/10`}
        >
          <div className="flex items-center justify-between pr-10">
            <span className="inline-flex gap-1.5">
              <i className="h-2 w-2 rounded-full bg-white/30" />
              <i className="h-2 w-2 rounded-full bg-white/30" />
              <i className="h-2 w-2 rounded-full bg-white/30" />
            </span>
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[10px] tracking-wider uppercase">
              {project.mockup.tag}
            </span>
          </div>

          <div className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md">
            <span className="material-symbols-outlined text-[30px] text-white">
              {project.mockup.icon}
            </span>
            <div>
              <div className="font-['Space_Grotesk',sans-serif] text-base font-bold text-white">
                {project.mockup.title}
              </div>
              <div className="font-mono text-xs text-white/75">
                {project.mockup.subtitle}
              </div>
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="mb-3">
          <h2
            id="project-modal-title"
            className="font-['Space_Grotesk',sans-serif] text-2xl font-bold leading-tight text-[#141819] dark:text-[#F8FAFC]"
          >
            {project.title}
          </h2>
          <p className="mt-1 font-mono text-xs text-[#EA6C11] dark:text-[#F97316]">
            {project.categoryLabel} · {project.duration} · {project.organization}
          </p>
        </div>

        <p className="mb-5 text-[14.5px] leading-relaxed text-[#454747] dark:text-[#CBD5E1]">
          {project.description}
        </p>

        {/* Key Highlights */}
        <div className="mb-5">
          <h3 className="mb-2.5 font-mono text-[11px] font-semibold tracking-wider text-[#5D5F5F] uppercase dark:text-[#94A3B8]">
            Key Highlights
          </h3>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-[13.5px] leading-snug text-[#454747] dark:text-[#CBD5E1]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#EA6C11] dark:text-[#F97316]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-4 dark:border-white/10">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-black/10 bg-[#F5F3EC] px-2.5 py-1 font-mono text-[11px] text-[#454747] dark:border-white/10 dark:bg-[#111720] dark:text-[#CBD5E1]"
              >
                {tech}
              </span>
            ))}
          </div>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#EA6C11] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#C85609] dark:bg-[#F97316] dark:hover:bg-[#EA6C11]"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Visit Live Website</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
