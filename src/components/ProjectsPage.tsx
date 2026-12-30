'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, FileText, Grid, Search, SearchX } from 'lucide-react';
import {
  FILTER_CATEGORIES,
  PROJECTS,
  type Project,
  type ProjectCategory,
} from '@/data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      all: PROJECTS.length,
      laravel: 0,
      react: 0,
      websites: 0,
      systems: 0,
    };
    for (const p of PROJECTS) {
      for (const c of p.categories) {
        counts[c] += 1;
      }
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeCategory === 'all' || project.categories.includes(activeCategory);
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        project.title,
        project.categoryLabel,
        project.organization,
        project.summary,
        project.description,
        ...project.stack,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, searchQuery]);

  const resetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#141819] dark:bg-[#0E131A] dark:text-[#F8FAFC]">
      <SiteHeader />

      <main>
        {/* Hero Header */}
        <section className="border-b border-[#C6C6C6] py-12 sm:py-16 dark:border-white/15">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-end gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto]">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-[#EA6C11] uppercase dark:text-[#F97316]">
                <Grid className="h-3.5 w-3.5" />
                <span>Selected Work &amp; Case Studies</span>
              </div>
              <h1 className="mb-4 max-w-3xl font-[family-name:var(--font-space-grotesk)] text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]">
                Projects &amp; web systems built for{' '}
                <span className="font-[family-name:var(--font-instrument-serif)] text-[1.12em] font-normal italic text-[#EA6C11] dark:text-[#F97316]">
                  real-world
                </span>{' '}
                scale.
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#454747] dark:text-[#CBD5E1]">
                A curated showcase of web applications, enterprise CMS/HRMS systems, and modern
                websites I have designed and developed. Click any project card to view full
                highlights, tech stack, and live links.
              </p>
            </div>

            <div className="grid grid-cols-3 border border-[#C6C6C6] bg-white lg:flex dark:border-white/15 dark:bg-[#141B24]">
              <div className="border-r border-[#C6C6C6] px-5 py-4 lg:min-w-[116px] dark:border-white/15">
                <div className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold leading-none">
                  {PROJECTS.length}
                </div>
                <div className="mt-1 font-mono text-[11px] tracking-wider text-[#5D5F5F] uppercase dark:text-[#94A3B8]">
                  Projects
                </div>
              </div>
              <div className="border-r border-[#C6C6C6] px-5 py-4 lg:min-w-[116px] dark:border-white/15">
                <div className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold leading-none">
                  {PROJECTS.filter((p) => Boolean(p.liveUrl)).length}
                </div>
                <div className="mt-1 font-mono text-[11px] tracking-wider text-[#5D5F5F] uppercase dark:text-[#94A3B8]">
                  Live URLs
                </div>
              </div>
              <div className="px-5 py-4 lg:min-w-[116px]">
                <div className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold leading-none">
                  100<span className="text-[#EA6C11] dark:text-[#F97316]">%</span>
                </div>
                <div className="mt-1 font-mono text-[11px] tracking-wider text-[#5D5F5F] uppercase dark:text-[#94A3B8]">
                  Responsive
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sticky Filter & Search Toolbar */}
        <section
          aria-label="Filter projects"
          className="border-b border-black/10 bg-[#F3F1EA]/90 py-5 backdrop-blur-md md:sticky md:top-16 md:z-30 dark:border-white/10 dark:bg-[#090D12]/90"
        >
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
            <div className="flex flex-wrap items-center gap-2" role="tablist">
              {FILTER_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                      isActive
                        ? 'border-[#EA6C11] bg-[#EA6C11] text-white dark:border-[#F97316] dark:bg-[#F97316]'
                        : 'border-[#C6C6C6] bg-white text-[#454747] hover:border-[#EA6C11] hover:text-[#141819] dark:border-white/15 dark:bg-[#141B24] dark:text-[#CBD5E1] dark:hover:border-[#F97316] dark:hover:text-white'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className="text-[10px] opacity-80">{categoryCounts[cat.id]}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-[270px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5D5F5F] dark:text-[#94A3B8]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects or tech stack..."
                aria-label="Search projects"
                className="w-full rounded-md border border-[#C6C6C6] bg-white py-2 pl-9 pr-3 text-sm text-[#141819] outline-none transition-shadow placeholder:text-[#5D5F5F] focus:border-[#EA6C11] focus:ring-2 focus:ring-[#EA6C11]/20 dark:border-white/15 dark:bg-[#141B24] dark:text-[#F8FAFC] dark:placeholder:text-[#94A3B8] dark:focus:border-[#F97316]"
              />
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="mb-6 flex items-center justify-between font-mono text-xs text-[#5D5F5F] dark:text-[#94A3B8]">
              <span>
                Showing {filteredProjects.length} of {PROJECTS.length} projects
              </span>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 font-semibold text-[#EA6C11] hover:underline dark:text-[#F97316]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Home</span>
              </Link>
            </div>

            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={setSelectedProject}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-[#C6C6C6] bg-white px-6 py-16 text-center dark:border-white/20 dark:bg-[#141B24]">
                <SearchX className="mx-auto mb-3 h-10 w-10 text-[#5D5F5F] dark:text-[#94A3B8]" />
                <h3 className="mb-1 font-[family-name:var(--font-space-grotesk)] text-xl font-bold">
                  No matching projects found
                </h3>
                <p className="mb-5 text-sm text-[#454747] dark:text-[#CBD5E1]">
                  Try clearing your search term or switching to another category filter.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="cursor-pointer rounded-md bg-[#EA6C11] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#C85609]"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Bottom CTA Band */}
        <section className="border-t border-[#C6C6C6] bg-[#F3F1EA] py-14 dark:border-white/15 dark:bg-[#090D12]">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[#C6C6C6] bg-white p-7 sm:p-9 lg:flex-row lg:items-center dark:border-white/15 dark:bg-[#141B24]">
              <div>
                <h2 className="mb-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold sm:text-3xl">
                  Have a project in mind?
                </h2>
                <p className="max-w-xl text-sm text-[#454747] sm:text-base dark:text-[#CBD5E1]">
                  Let&apos;s build your next Laravel web application, RESTful API, or modern web
                  platform together.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#EA6C11] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C85609] dark:bg-[#F97316] dark:hover:bg-[#EA6C11]"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="/assets/CURRICULUM_VITAE_PARTH.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#C6C6C6] bg-white px-5 py-2.5 text-sm font-semibold text-[#141819] transition-colors hover:border-[#EA6C11] hover:text-[#EA6C11] dark:border-white/15 dark:bg-[#1A222D] dark:text-[#F8FAFC] dark:hover:border-[#F97316] dark:hover:text-[#F97316]"
                >
                  <FileText className="h-4 w-4" />
                  <span>View Resume</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      {/* Case Study Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
