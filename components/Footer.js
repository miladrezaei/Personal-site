'use client';

import {
  FaHeart,
  FaTelegram,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaArrowUp,
} from 'react-icons/fa';

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#aboutme' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    {
      name: 'Telegram',
      icon: FaTelegram,
      href: 'https://t.me/',
      color: 'hover:text-blue-400',
    },
    {
      name: 'GitHub',
      icon: FaGithub,
      href: 'https://github.com/',
      color: 'hover:text-gray-300',
    },
    {
      name: 'LinkedIn',
      icon: FaLinkedin,
      href: 'https://linkedin.com/in/',
      color: 'hover:text-blue-500',
    },
    {
      name: 'Instagram',
      icon: FaInstagram,
      href: 'https://instagram.com/',
      color: 'hover:text-pink-500',
    },
  ];

  return (
    <footer className='relative bg-gradient-to-b from-slate-900 to-slate-950 pt-16 pb-8 px-4 overflow-hidden'>
      <div className='absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent'></div>
      <div className='absolute -top-20 left-1/4 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl'></div>
      <div className='absolute -top-10 right-1/4 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl'></div>

      <div className='max-w-7xl mx-auto relative z-10'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 mb-12'>
          <div className='lg:col-span-2'>
            <div className='flex items-center gap-3 mb-6'>
              <div className='w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center'>
                <span className='text-white font-bold text-xl'>MR</span>
              </div>
              <div>
                <h3 className='text-2xl font-bold text-white'>Milad Rezaei</h3>
                <p className='text-amber-400 text-sm'>Frontend Developer</p>
              </div>
            </div>
            <p className='text-slate-300 leading-relaxed max-w-xl'>
              Passionate frontend developer creating modern, responsive web
              experiences with React, Next.js, and cutting-edge technologies.
            </p>
          </div>
          <div>
            <h4 className='text-xl font-bold text-white mb-6 pb-2 border-b border-slate-700/50'>
              Quick Links
            </h4>
            <ul className='space-y-3'>
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className='text-slate-400 hover:text-amber-400 transition-colors duration-300 
                             flex items-center gap-2 group'
                  >
                    <div
                      className='w-1.5 h-1.5 rounded-full bg-amber-500 opacity-0 
                                  group-hover:opacity-100 transition-opacity duration-300'
                    ></div>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className='text-xl font-bold text-white mb-6 pb-2 border-b border-slate-700/50'>
              Connect With Me
            </h4>
            <div className='flex gap-4 mb-6'>
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    className={`p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 
                              text-slate-400 ${social.color} transition-all duration-300 
                              hover:scale-110 hover:bg-slate-800/80`}
                    title={social.name}
                  >
                    <Icon className='w-5 h-5' />
                  </a>
                );
              })}
            </div>
            <p className='text-slate-400 text-sm'>
              Feel free to reach out for collaborations or opportunities
            </p>
          </div>
        </div>
        <div className='border-t border-slate-800/50 my-8'></div>
        <div className='flex flex-col md:flex-row items-center justify-between gap-6'>
          <div className='text-center md:text-left'>
            {/* <p className='text-slate-400'>
              © {currentYear} Milad Rezaei. All rights reserved.
            </p> */}
            <p className='text-slate-500 text-md mt-1 flex items-center justify-center md:justify-start gap-1'>
              Made with <FaHeart className='text-red-500 w-3 h-3' /> and lots of
              coffee
            </p>
          </div>
          <button
            onClick={scrollToTop}
            className='group flex items-center gap-2 px-6 py-3 
                     bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 
                     text-slate-400 hover:text-amber-400 rounded-xl
                     transition-all duration-300 hover:scale-105 hover:border-amber-500/50'
            aria-label='Scroll to top'
          >
            <span>Back to Top</span>
            <FaArrowUp className='w-4 h-4 group-hover:-translate-y-1 transition-transform duration-300' />
          </button>
        </div>
        {/* <div className='mt-8 text-center'>
          <div className='inline-flex flex-wrap items-center justify-center gap-4 text-slate-500 text-sm'>
            <a
              href='#privacy'
              className='hover:text-slate-300 transition-colors duration-300'
            >
              Privacy Policy
            </a>
            <span className='w-1 h-1 rounded-full bg-slate-700'></span>
            <a
              href='#terms'
              className='hover:text-slate-300 transition-colors duration-300'
            >
              Terms of Service
            </a>
            <span className='w-1 h-1 rounded-full bg-slate-700'></span>
            <span>Version 1.0.0</span>
          </div>
        </div> */}
      </div>
      <div className='absolute bottom-0 left-0 right-0 h-20'>
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className='absolute w-1 h-1 bg-amber-400/20 rounded-full'
            style={{
              left: `${Math.random() * 100}%`,
              bottom: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 5}s infinite ease-in-out`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          ></div>
        ))}
      </div>
      <style jsx global>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) translateX(0);
            opacity: 0.2;
          }
          50% {
            transform: translateY(-20px) translateX(10px);
            opacity: 0.5;
          }
        }
      `}</style>
    </footer>
  );
}

export default Footer;
