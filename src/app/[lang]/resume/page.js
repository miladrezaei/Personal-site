'use client';
import { useTranslation } from 'react-i18next';
import Image from 'next/image';

import { SiNextdotjs, SiReact, SiJavascript, SiReactquery, SiAxios, SiGit, SiMui, SiHtml5, SiTailwindcss, SiVite, SiStyledcomponents, SiFigma, SiBootstrap, SiSass, SiWordpress } from 'react-icons/si';
import { FiGlobe, FiLayers, FiDatabase, FiUser, FiBriefcase, FiCode, FiBookOpen, FiMail, FiPhone, FiGithub, FiDownload, FiPrinter } from 'react-icons/fi';
import { FaCss3Alt } from 'react-icons/fa';
import styles from './Resume.module.css';

function ResumePage() {
  const { t } = useTranslation();

  const skills = [
    { name: 'Next.js', Icon: SiNextdotjs, color: '#152b45' },
    { name: 'React.js', Icon: SiReact, color: '#0788b2' },
    { name: 'JavaScript (ES6)', Icon: SiJavascript, color: '#b68904' },
    { name: 'TanStack Query (React Query)', Icon: SiReactquery, color: '#d64e48' },
    { name: 'Axios', Icon: SiAxios, color: '#6449ba' },
    { name: 'Git', Icon: SiGit, color: '#df5235' },
    { name: 'Material UI', Icon: SiMui, color: '#087fd3' },
    { name: 'React Context', Icon: SiReact, color: '#128eae' },
    { name: 'REST API', Icon: FiGlobe, color: '#187987' },
    { name: 'Zustand', Icon: FiLayers, color: '#8551ac' },
    { name: 'HTML5', Icon: SiHtml5, color: '#e55732' },
    { name: 'CSS3', Icon: FaCss3Alt, color: '#276bb0' },
    { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#0395ab' },
    { name: 'Vite', Icon: SiVite, color: '#7747cb' },
    { name: 'styled-components', Icon: SiStyledcomponents, color: '#b74187' },
    { name: 'Figma', Icon: SiFigma, color: '#aa4989' },
    { name: 'Bootstrap', Icon: SiBootstrap, color: '#7649b9' },
    { name: 'Sass', Icon: SiSass, color: '#c93f80' },
    { name: 'SQL', Icon: FiDatabase, color: '#1a708b' },
    { name: 'WordPress', Icon: SiWordpress, color: '#1c739a' },
  ];

  const jobs = t('resume.jobs', { returnObjects: true });
  const education = t('resume.education', { returnObjects: true });

  return (
    <main className={`${styles.resume} max-w-5xl mx-auto px-4 py-8 text-slate-300 print:p-0`}>
      <div className='mb-6 flex flex-wrap items-center justify-center gap-3 print:hidden'>
        <a
          href='/resume/Milad-Rezaei-Jahed-EN.pdf'
          download
          className='inline-flex items-center gap-2 transition hover:brightness-125 rounded-xl bg-amber-400 px-5 py-3 font-semibold text-slate-900'
        >
          <FiDownload /> {t('resume.english')}
        </a>
        <a
          href='/resume/Milad-Rezaei-Jahed-FA.pdf'
          download
          className='inline-flex items-center gap-2 transition hover:brightness-125 rounded-xl border border-amber-400 px-5 py-3 font-semibold text-amber-400'
        >
          <FiDownload /> {t('resume.persian')}
        </a>
        <button onClick={() => window.print()} className='inline-flex items-center gap-2 px-3 py-2 hover:text-amber-400'>
          <FiPrinter /> {t('resume.print')}
        </button>
      </div>
      <div className={styles.sheet}>
        <div className={styles.banner}>
          <div className='relative size-28 shrink-0 overflow-hidden rounded-full ring-2 ring-amber-300 ring-offset-4 ring-offset-slate-900'>
            <Image
              src='/resume/milad.jpg'
              alt={t('common.name')}
              width={7008}
              height={4672}
              sizes='304px'
              className='absolute -left-[91%] -top-[8%] w-[270%] max-w-none'
            />
          </div>
          <div>
            <h1 className='text-3xl md:text-4xl font-bold text-white'>
              {t('common.name')}
            </h1>
            <p className='mt-2 text-lg font-semibold text-amber-300'>{t('resume.role')}</p>
          </div>
          <div className={styles.contacts}>
            <a href='mailto:miladjahedwork@gmail.com'><FiMail /> miladjahedwork@gmail.com</a>
            <a href='tel:+989227515303'><FiPhone /> +98 922 751 5303</a>
            <a href='https://github.com/miladrezaei'><FiGithub /> github.com/miladrezaei</a>
          </div>
        </div>
        <div className={styles.content}>
          <h2>
            <FiUser /> {t('resume.about')}
          </h2>
          <p className='mt-3'>{t('resume.profile')}</p>
          <p className='mt-3'>{t('resume.values')}</p>
          <p className='mt-3'>
            {t('resume.git')}{' '}
            <a href='https://github.com/miladrezaei' className='underline'>{t('social.github')}</a>
            {t('resume.thanks')}
          </p>
          <h2>
            <FiBriefcase /> {t('resume.work')}
          </h2>
          <p className='mt-1 text-sm'>{t('resume.calendar')}</p>
          {jobs.map(({ title, organization, date }) => (
            <section key={organization + title} className={styles.entry}>
              <div className='flex flex-wrap justify-between gap-2'>
                <h3 className='font-bold'>{title}</h3>
                <span className='text-sm'>{date}</span>
              </div>
              <p>{organization}</p>
            </section>
          ))}
          <h2>
            <FiCode /> {t('resume.skills')}
          </h2>
          <ul dir='ltr'>
            {skills.map(({ name, Icon, color }) => (
              <li key={name}>
                <Icon style={{ color }} /> {name}
              </li>
            ))}
          </ul>
          <h2>
            <FiBookOpen /> {t('resume.educationTitle')}
          </h2>
          {education.map(({ title, organization, date }) => (
            <section key={organization + title} className={styles.entry}>
              <div className='flex flex-wrap justify-between gap-2'>
                <h3 className='font-bold'>{title}</h3>
                <span className='text-sm'>{date}</span>
              </div>
              <p>{organization}</p>
            </section>
          ))}
          <h2>
            <FiGlobe /> {t('resume.languages')}
          </h2>
          <p className='mt-3'>{t('resume.levels')}</p>
        </div>
      </div>
    </main>
  );
}

export default ResumePage;
