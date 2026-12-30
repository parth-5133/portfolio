import type { Metadata } from 'next';
import { ProjectsPage } from '@/components/ProjectsPage';

export const metadata: Metadata = {
  title: 'Projects Showcase',
  description:
    'Explore web applications, enterprise CMS/HRMS systems, and modern websites built by Parth Patel using PHP, Laravel, Next.js, React, and MySQL.',
};

export default function ProjectsRoute() {
  return <ProjectsPage />;
}
