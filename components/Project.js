'use client';
import React from 'react';
import ProjectCard from '../template/ProjectCard';
import { projectsList, techIcons, techColors } from '../template/projectsList';
import Link from 'next/link';
function Project() {
  const ProjectFilter = projectsList.slice(0, 3);

  return (
    <section
      id='portfolio'
      className='flex flex-col justify-center items-center mt-30 px-4'
    >
    
      <div className='text-center mb-12 md:mb-20'>
        <span
          className='inline-block px-4 py-2 text-sm font-semibold text-amber-400 
               bg-amber-400/10 rounded-full border border-amber-400/20 mb-4'
        >
          Featured Projects
        </span>
        <h2 className='text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6'>
          My <span className='text-amber-400'>Portfolio</span>
        </h2>
        <p className='text-lg text-slate-300 leading-relaxed max-w-3xl mx-auto'>
          Explore my collection of web development projects showcasing modern
          technologies, responsive design, and innovative solutions. Each
          project reflects my passion for creating exceptional digital
          experiences.
        </p>
      </div>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-5 lg:w-300'>
        {ProjectFilter.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            techIcons={techIcons}
            techColors={techColors}
          />
        ))}
      </div>
      <Link
        href='/myprojects'
        className='mt-7 mb-30 border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white font-semibold px-6 py-3 rounded-lg transition-colors'
      >
        See All Project
      </Link>
    </section>
  );
}

export default Project;
