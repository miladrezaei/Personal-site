'use client';
import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import Link from 'next/link';

function ProjectCard({ project, techIcons, techColors }) {
  const { t } = useTranslation();

  const { title, description, images, technologies, link } = project;

  return (
    <div
      className='group bg-slate-800/60 backdrop-blur-sm rounded-2xl border border-slate-700/50 
                   p-5 md:p-6 shadow-xl hover:shadow-2xl transition-all duration-300 
                   hover:border-slate-600 hover:scale-[1.02] overflow-hidden'
    >
     
      <div className='relative overflow-hidden rounded-xl mb-5'>
        <a
          href={link}
          target='_blank'
          rel='noopener noreferrer'
          className='block'
        >
          <Image
            src={images[0]}
            alt={t(title)}
            width={600}
            height={400}
            className='w-full h-48 md:h-56 object-cover rounded-xl 
                     group-hover:scale-105 transition-transform duration-500'
          />
          
          <div
            className='absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent 
                        to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'
          />
        </a>
      </div>

     
      <div className='space-y-4'>
       
        <a
          href={link}
          target='_blank'
          rel='noopener noreferrer'
          className='block group/title'
        >
          <h3
            className='text-xl md:text-2xl font-bold text-white 
                       group-hover/title:text-amber-400 transition-colors duration-300'
          >
            {t(title)}
          </h3>
        </a>

      
        <p className='text-slate-300/90 text-sm md:text-base leading-relaxed line-clamp-2'>
          {t(description)}
        </p>

        
        <div className='flex flex-wrap gap-3 items-center pt-3 border-t border-slate-700/50'>
          {technologies.map((tech) => {
            const Icon = techIcons?.[tech];
            const color = techColors?.[tech] || '#fbbf24'; 

            return Icon ? (
              <div key={tech} className='relative group/icon' title={tech}>
                <div
                  className='absolute inset-0 bg-slate-900/30 rounded-full 
                              scale-0 group-hover/icon:scale-100 transition-transform duration-300'
                />
                <Icon
                  style={{ color }}
                  className='text-2xl md:text-2xl relative z-10 
                           transition-all duration-300 
                           group-hover/icon:scale-110 group-hover/icon:-translate-y-1'
                />
              </div>
            ) : (
              <span
                key={tech}
                className='px-3 py-1 text-xs md:text-sm bg-slate-900/50 
                         text-amber-300 font-medium rounded-lg border border-slate-700
                         hover:bg-slate-800 transition-colors duration-300'
              >
                {tech}
              </span>
            );
          })}
        </div>

      
        <div className='pt-4'>
          <Link
            href={link}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center justify-center gap-2
                     px-6 py-3 w-full text-center font-semibold
                     border-2 border-amber-500 text-amber-500 
                     rounded-xl hover:bg-amber-500 hover:text-white
                     hover:border-amber-400
                     transition-all duration-300 hover:scale-[1.02]
                     active:scale-95 group/btn'
          >
            <span>{link.startsWith('/') ? t('projects.preview') : t('projects.code')}</span>
            <svg
              className='rtl:rotate-180 w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M14 5l7 7m0 0l-7 7m7-7H3'
              />
            </svg>
          </Link>
        </div>
      </div>

      
      <div
        className='pointer-events-none absolute -right-10 -top-10 w-40 h-40
                    bg-gradient-to-br from-amber-500/5 to-transparent 
                    rounded-full blur-xl group-hover:scale-125 transition-transform duration-700'
      />
    </div>
  );
}

export default ProjectCard;
