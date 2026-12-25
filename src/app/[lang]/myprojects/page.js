'use client';
import { useTranslation } from 'react-i18next';
import ProjectCard from "../../../../template/ProjectCard";
import {
  projectsList,
  techIcons,
  techColors,
} from "../../../../template/projectsList";
function ProjectPage() {
  const { t } = useTranslation();

  return (
    <section
      id="projects"
      className="flex flex-col justify-center items-center py-12 px-4"
    >
      <div className="w-full max-w-200">
        <div className="text-center">
          <h1 className="text-4xl text-amber-400 md:text-5xl font-bold">
            {t('projects.pageTitle')}
          </h1>

          <p className="text-lg text-slate-300 leading-relaxed">
            {t('projects.pageIntro')}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 w-full max-w-300">
        {projectsList.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            techIcons={techIcons}
            techColors={techColors}
          />
        ))}
      </div>
    </section>
  );
}

export default ProjectPage;
