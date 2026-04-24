'use client';
import ProjectCard from "../../../template/ProjectCard";
import {
  projectsList,
  techIcons,
  techColors,
} from "../../../template/projectsList";
function ProjectPage() {
  return (
    <section
      id="skills"
      className="flex flex-col justify-center items-center mt-30 px-4"
    >
      <div className="w-200">
        <div className="text-center">
          <h2 className="text-4xl text-amber-400 md:text-5xl font-bold">
            Project
          </h2>

          <p className="text-lg text-slate-300 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium
            consectetur praesentium obcaecati! Omnis odio totam nostrum, harum
            accusantium veritatis debitis sapiente aliquam laudantium voluptate
            incidunt corporis itaque, dicta suscipit neque?
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-5">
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
