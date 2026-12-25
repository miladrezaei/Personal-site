'use client';
import { useTranslation } from 'react-i18next';
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaBootstrap,
  FaWordpress,
  FaFigma,
  FaDatabase,
} from 'react-icons/fa';
import {
  SiTailwindcss,
  SiNextdotjs,
  SiGit,
  SiJavascript,
  SiMysql,
} from 'react-icons/si';
import styles from './ProgressBar.module.css';

const ListSkills = [
  { id: 1, name: 'HTML', Icon: FaHtml5, percent: 95, color: '#E44D26' },
  { id: 2, name: 'CSS', Icon: FaCss3Alt, percent: 80, color: '#1572B6' },
  {
    id: 3,
    name: 'JavaScript',
    Icon: SiJavascript,
    percent: 70,
    color: '#F7DF1E',
  },
  { id: 4, name: 'React', Icon: FaReact, percent: 60, color: '#61DAFB' },
  { id: 5, name: 'Next.js', Icon: SiNextdotjs, percent: 50, color: '#fff' },
  {
    id: 6,
    name: 'Tailwind',
    Icon: SiTailwindcss,
    percent: 77,
    color: '#38BDF8',
  },
  {
    id: 7,
    name: 'Bootstrap',
    Icon: FaBootstrap,
    percent: 80,
    color: '#7E13F8',
  },
  { id: 8, name: 'Git', Icon: SiGit, percent: 70, color: '#F05032' },
  {
    id: 9,
    name: 'SQL',
    Icon: FaDatabase,
    percent: 57,
    color: '#FF7262',
  },
  {
    id: 10,
    name: 'MySQL',
    Icon: SiMysql,
    percent: 60,
    color: '#005D85',
  },
  {
    id: 11,
    name: 'WordPress',
    Icon: FaWordpress,
    percent: 80,
    color: '#21759B',
  },
  {
    id: 12,
    name: 'Figma',
    Icon: FaFigma,
    percent: 40,
    color: '#FF7262',
  },
];

function ProgressBar() {
  const { t, i18n } = useTranslation();
  const percentFormat = new Intl.NumberFormat(i18n.language, { style: 'percent' });
  const average = ListSkills.reduce((sum, skill) => sum + skill.percent, 0) / ListSkills.length;

  return (
    <div className='relative py-8 md:py-12 px-4 overflow-hidden'>
    
      <div className='absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-amber-500/5 to-transparent'></div>
      <div className='absolute -bottom-20 -left-20 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl'></div>

      <div className='max-w-7xl mx-auto relative z-10'>
       
        <div className='text-center mb-8 md:mb-20'>
          <span
            className='inline-block px-4 py-2 text-sm font-semibold text-amber-400 
                         bg-amber-400/10 rounded-full border border-amber-400/20 mb-4'
          >
            {t('skills.badge')}
          </span>
          <h2 className='text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6'>
            {t('skills.title.prefix')} <span className='text-amber-400'>{t('skills.title.accent')}</span>
          </h2>
          <p className='text-base md:text-lg text-slate-300 leading-relaxed max-w-3xl mx-auto'>
            {t('skills.intro')}
          </p>
        </div>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6'>
          {ListSkills.map(({ id, name, Icon, percent, color }) => (
            <div
              key={id}
              className='group bg-slate-800/40 backdrop-blur-sm rounded-xl md:rounded-2xl border border-slate-700/50 
                       p-4 md:p-6 hover:border-slate-600 transition-all duration-300 
                       hover:scale-[1.02] hover:shadow-xl md:hover:shadow-2xl hover:shadow-slate-900/30'
            >
           
              <div className='flex flex-col items-center justify-between mb-4 md:mb-6'>
                <div className='flex flex-col sm:flex-row items-center gap-3 md:gap-4'>
                  <div
                    className='relative p-2 md:p-3 rounded-lg md:rounded-xl bg-slate-900/50 border border-slate-700/50 
                             group-hover:scale-110 transition-transform duration-300'
                    style={{ backgroundColor: `${color}15` }}
                  >
                    <Icon
                      className='text-xl md:text-2xl lg:text-3xl'
                      style={{ color }}
                    />
                    <div
                      className='absolute inset-0 rounded-lg md:rounded-xl border-2 border-transparent 
                                  group-hover:border-current group-hover:opacity-30 
                                  transition-all duration-500'
                    ></div>
                  </div>
                  <div>
                    <h3 className='text-base md:text-xl font-bold text-white'>
                      {name}
                    </h3>
                    <p className='text-xs md:text-sm text-slate-400'>
                      {t('skills.proficiency')}
                    </p>
                  </div>
                </div>

               
                <div className='relative mt-4'>
                  <div
                    className='w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full bg-slate-900/50 border border-slate-700/50 
                                flex items-center justify-center group-hover:scale-110 
                                transition-transform duration-300'
                  >
                    <span className='text-lg md:text-xl lg:text-2xl font-bold text-white'>
                      {percentFormat.format(percent / 100)}
                    </span>
                  </div>
                  <svg className='absolute inset-0 w-full h-full transform -rotate-90'>
                    <circle
                      cx='50%'
                      cy='50%'
                      r='calc(50% - 2px)'
                      stroke='currentColor'
                      strokeWidth='1.5'
                      fill='transparent'
                      className='text-slate-700/50'
                    />
                    <circle
                      cx='50%'
                      cy='50%'
                      r='calc(50% - 2px)'
                      stroke={color}
                      strokeWidth='1.5'
                      fill='transparent'
                      strokeDasharray={`${percent * 1.76} 176`}
                      className='transition-all duration-1000 ease-out'
                    />
                  </svg>
                </div>
              </div>

              
              <div className='space-y-2 md:space-y-3'>
                <div className='flex justify-between text-xs md:text-sm'>
                  <span className='text-slate-300'>{t('skills.beginner')}</span>
                  <span className='text-slate-300'>{t('skills.expert')}</span>
                </div>
                <div className='relative'>
                  <div className='absolute inset-0 bg-slate-700/30 rounded-full h-1.5 md:h-2'></div>
                  <div className='relative h-1.5 md:h-2 rounded-full overflow-hidden'>
                    <div
                      className='absolute inset-y-0 start-0 rounded-full transition-all duration-1000 ease-out'
                      style={{
                        width: `${percent}%`,
                        background: `linear-gradient(90deg, ${color}30, ${color})`,
                        boxShadow: `0 0 10px ${color}30`,
                      }}
                    >
                      <div
                        className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent ${styles['animate-shimmer']}`}
                      ></div>
                    </div>
                  </div>
                  <div
                    className='absolute top-1/2 w-3 h-3 md:w-4 md:h-4 rounded-full border border-white 
                              shadow -translate-y-1/2 transition-all duration-1000 ease-out'
                    style={{
                      insetInlineStart: `calc(${percent}% - 6px)`,
                      backgroundColor: color,
                      boxShadow: `0 0 8px ${color}`,
                    }}
                  ></div>
                </div>

              
                <div className='flex justify-between text-[10px] md:text-xs text-slate-400'>
                  {[0, 25, 50, 75, 100].map((value) => (
                    <span key={value}>{percentFormat.format(value / 100)}</span>
                  ))}
                </div>
              </div>

              
              <div
                className='absolute bottom-0 left-0 right-0 h-0.5 md:h-1 bg-gradient-to-r from-transparent 
                          via-current to-transparent opacity-0 group-hover:opacity-100 
                          transition-opacity duration-300'
                style={{ color }}
              ></div>
            </div>
          ))}
        </div>

        
        <div className='mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6'>
          <div
            className='bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl md:rounded-2xl 
                        p-4 md:p-6 border border-slate-700/50 text-center'
          >
            <div className='text-2xl md:text-3xl lg:text-4xl font-bold text-amber-400 mb-1 md:mb-2'>
              <bdi dir='ltr'>{ListSkills.length.toLocaleString(i18n.language)}+</bdi>
            </div>
            <div className='text-sm md:text-base text-slate-300'>
              {t('skills.technologies')}
            </div>
          </div>
          <div
            className='bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl md:rounded-2xl 
                        p-4 md:p-6 border border-slate-700/50 text-center'
          >
            <div className='text-2xl md:text-3xl lg:text-4xl font-bold text-purple-400 mb-1 md:mb-2'>
              {percentFormat.format(average / 100)}
            </div>
            <div className='text-sm md:text-base text-slate-300'>
              {t('skills.average')}
            </div>
          </div>
          <div
            className='bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl md:rounded-2xl 
                        p-4 md:p-6 border border-slate-700/50 text-center'
          >
            <div className='text-2xl md:text-3xl lg:text-4xl font-bold text-blue-400 mb-1 md:mb-2'>
              ∞
            </div>
            <div className='text-sm md:text-base text-slate-300'>
              {t('skills.learning')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProgressBar;
