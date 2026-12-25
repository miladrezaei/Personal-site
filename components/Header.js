'use client';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import LanguageSwitch from './LanguageSwitch';
import { CiUser, CiHome, CiMail } from 'react-icons/ci';
import { GrProjects } from 'react-icons/gr';
import { FaBriefcase } from 'react-icons/fa';

import {
  RiCodeView,
  RiFileTextLine,
  RiMenuLine,
  RiCloseLine,
} from 'react-icons/ri';

function Header() {
  const { t, i18n } = useTranslation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: t('nav.home'), icon: CiHome, href: `/${i18n.language}#home` },
    { id: 'about', label: t('nav.about'), icon: CiUser, href: `/${i18n.language}#aboutme` },
    {
      id: 'MyExpertise',
      label: t('nav.expertise'),
      icon: RiCodeView,
      href: `/${i18n.language}#MyExpertise`,
    },
    {
      id: 'portfolio',
      label: t('nav.portfolio'),
      icon: GrProjects,
      href: `/${i18n.language}#portfolio`,
    },
    {
      id: 'MyExperiences',
      label: t('nav.experience'),
      icon: FaBriefcase,
      href: `/${i18n.language}#MyExperiences`,
    },
    { id: 'contact', label: t('nav.contact'), icon: CiMail, href: `/${i18n.language}#contact` },
  ];

  return (
    <>
      <header
        className={`print:hidden fixed top-6 left-1/2 transform -translate-x-1/2 w-[95%] max-w-8xl z-50
                   transition-all duration-300 ${scrolled ? 'top-4' : 'top-6'}`}
      >
        <div
          className={`relative rounded-2xl transition-all duration-300 
                       ${
                         scrolled
                           ? 'bg-slate-900/90 backdrop-blur-lg border border-slate-700/50 shadow-2xl shadow-slate-900/30'
                           : 'bg-slate-900/70 backdrop-blur-md border border-slate-700/30'
                       }`}
        >
          <div className='flex items-center justify-between p-3 md:p-4'>
            <Link
              href={`/${i18n.language}#home`}
              className='group/logo flex items-center gap-3 px-4 py-2 rounded-xl hover:bg-slate-800/50 
                       transition-all duration-300 relative z-10'
            >
              <div className='relative'>
                <div
                  className='w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 
                              flex items-center justify-center group-hover/logo:scale-110 transition-transform duration-300'
                >
                  <span className='text-white font-bold text-xl'>M</span>
                </div>
                <div
                  className='absolute -inset-1 rounded-full bg-amber-500/20 blur-sm 
                              opacity-0 group-hover/logo:opacity-100 transition-opacity duration-300'
                ></div>
              </div>
              <div className='hidden sm:block'>
                <div className='text-white font-bold text-lg'>{t('nav.firstName')}</div>
                <div className='text-amber-400 text-xs'>{t('nav.shortRole')}</div>
              </div>
            </Link>
            <nav className='hidden xl:flex text-sm 2xl:text-base items-center gap-1'>
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className='group/nav relative px-2 2xl:px-4 py-3 rounded-xl flex items-center gap-2
                             text-slate-300 hover:text-white transition-all duration-300'
                  >
                    <div
                      className='absolute inset-0 bg-slate-800/50 rounded-xl scale-0 
                                  group-hover/nav:scale-100 transition-transform duration-300'
                    ></div>
                    <Icon className='w-5 h-5 relative z-10' />
                    <span className='font-medium relative z-10'>
                      {item.label}
                    </span>
                    <div
                      className='absolute bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r 
                                  from-transparent via-amber-500 to-transparent opacity-0 
                                  group-hover/nav:opacity-100 transition-opacity duration-300'
                    ></div>
                  </Link>
                );
              })}
            </nav>
            <div className='flex items-center gap-2'>
              <LanguageSwitch />
              <Link
                href={`/${i18n.language}/resume`}
                className='group/cv relative hidden sm:flex items-center gap-2 px-5 py-3 rounded-xl 
                         bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold
                         hover:from-amber-600 hover:to-amber-700 transition-all duration-300 
                         hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl z-50'
              >
                <RiFileTextLine className='w-5 h-5' />
                <span>{t('nav.cv')}</span>
                <div
                  className='absolute inset-0 rounded-xl border-2 border-amber-400/30 
                              opacity-0 group-hover/cv:opacity-100 transition-opacity duration-300'
                ></div>
              </Link>
              <button
                aria-label={t('nav.toggle')}
                aria-expanded={isMenuOpen}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className='xl:hidden p-3 rounded-xl bg-slate-800/50 border border-slate-700/50
                         text-slate-300 hover:text-white hover:bg-slate-800 
                         transition-all duration-300'
              >
                {isMenuOpen ? (
                  <RiCloseLine className='w-6 h-6' />
                ) : (
                  <RiMenuLine className='w-6 h-6' />
                )}
              </button>
            </div>
          </div>
          <div
            className={`xl:hidden overflow-hidden transition-all duration-500 ease-in-out
                         ${
                           isMenuOpen
                             ? 'max-h-[75vh] overflow-y-auto opacity-100'
                             : 'max-h-0 opacity-0'
                         }`}
          >
            <div className='border-t border-slate-700/50 p-4'>
              <div className='flex flex-col gap-2'>
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className='group flex items-center gap-3 px-4 py-3 rounded-xl 
                               text-slate-300 hover:text-white hover:bg-slate-800/50 
                               transition-all duration-300'
                    >
                      <Icon className='w-5 h-5' />
                      <span className='font-medium'>{item.label}</span>
                      <div
                        className='ms-auto w-2 h-2 rounded-full bg-amber-500
                                    opacity-0 group-hover:opacity-100 transition-opacity duration-300'
                      ></div>
                    </Link>
                  );
                })}

               
                <Link
                  href={`/${i18n.language}/resume`}
                  onClick={() => setIsMenuOpen(false)}
                  className='group mt-4 flex items-center justify-center gap-2 px-4 py-3 rounded-xl 
                           bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold
                           hover:from-amber-600 hover:to-amber-700 transition-all duration-300'
                >
                  <RiFileTextLine className='w-5 h-5' />
                  <span>{t('nav.cv')}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>
      <div className='print:hidden h-24 md:h-28'></div>
    </>
  );
}

export default Header;
