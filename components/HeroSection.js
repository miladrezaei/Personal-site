'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FaGithub, FaLinkedin, FaTelegram, FaArrowRight } from 'react-icons/fa';

function Herosection() {
  const techIcons = [
    { name: 'React', src: '/image/icons/react.svg', color: '#61DAFB' },
    { name: 'Next.js', src: '/image/icons/next-js.svg', color: '#000000' },
    { name: 'HTML', src: '/image/icons/html.png', color: '#E44D26' },
    { name: 'CSS', src: '/image/icons/CSS.svg', color: '#1572B6' },
    {
      name: 'JavaScript',
      src: '/image/icons/JavaScript.png',
      color: '#F7DF1E',
    },
    { name: 'Tailwind', src: '/image/icons/Tailwind.svg', color: '#38BDF8' },
    { name: 'Git', src: '/image/icons/git.svg', color: '#F05032' },
  ];

  return (
    <section className='relative min-h-screen flex items-center py-8 md:py-16 px-4 sm:px-6 lg:px-16 overflow-hidden'>
      
      <div className='absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900'></div>
      <div className='absolute top-0 left-0 w-full h-64 md:h-96 bg-gradient-to-b from-amber-500/10 to-transparent'></div>
      <div className='absolute -top-10 -right-10 md:-top-20 md:-right-20 w-60 h-60 md:w-96 md:h-96 bg-amber-500/5 rounded-full blur-xl md:blur-3xl'></div>
      <div className='absolute -bottom-10 -left-10 md:-bottom-20 md:-left-20 w-60 h-60 md:w-96 md:h-96 bg-purple-500/5 rounded-full blur-xl md:blur-3xl'></div>

      <div className='max-w-7xl mx-auto w-full relative z-10'>
        <div className='flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 lg:gap-16 xl:gap-20'>
          
          <div className='lg:w-1/2 xl:w-2/5 flex flex-col gap-4 sm:gap-6 md:gap-8 order-2 lg:order-1'>
         
            <div className='inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-amber-400/10 rounded-full border border-amber-400/20 w-fit'>
              <div className='w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-400 animate-pulse'></div>
              <span className='text-amber-400 text-xs sm:text-sm font-medium'>
                Front-end programmer
              </span>
            </div>

           
            <div className='space-y-2 sm:space-y-3 md:space-y-4'>
              <p className='text-base sm:text-lg md:text-xl lg:text-2xl text-white font-light'>
                Hello, Im
              </p>

              <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-5xl font-bold text-amber-400 leading-tight'>
                Milad Rezaei Jahed
              </h1>
            </div>
            <p className='text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-2xl'>
              I am a web developer with 1 year of experience in React and Next.
              I have a strong foundation in front-end development and am skilled
              in creating user-friendly and responsive web applications using
              React and Next.
            </p>
            <div className='flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4 md:mt-6'>
              <Link
                href='#contact'
                className='group inline-flex items-center justify-center gap-2 sm:gap-3 
                         px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-amber-500 to-amber-600 
                         text-white font-semibold rounded-lg sm:rounded-xl hover:from-amber-600 
                         hover:to-amber-700 transition-all duration-300 hover:scale-105 
                         hover:shadow-xl hover:shadow-amber-500/20 active:scale-95 text-sm sm:text-base'
              >
                <span>Get In Touch</span>
                <FaArrowRight className='w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300' />
              </Link>
              <Link
                href='/projects'
                className='group inline-flex items-center justify-center gap-2 sm:gap-3 
                         px-6 sm:px-8 py-3 sm:py-4 border-2 border-slate-600 
                         text-slate-300 font-semibold rounded-lg sm:rounded-xl hover:bg-slate-800/50 
                         hover:border-slate-500 transition-all duration-300 hover:scale-105 
                         hover:shadow-xl active:scale-95 text-sm sm:text-base'
              >
                <span>View My Work</span>
                <FaArrowRight className='w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300' />
              </Link>
            </div>

            
            <div className='flex gap-4 sm:gap-6 mt-6 md:mt-8'>
              <Link
                href='https://github.com/miladrezaei'
                target='_blank'
                className='group relative'
              >
                <div className='absolute inset-0 bg-slate-800 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300'></div>
                <div className='relative p-2 sm:p-3 text-slate-400 hover:text-white transition-colors duration-300'>
                  <FaGithub className='w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7' />
                </div>
              </Link>
              <Link
                href='https://linkedin.com/in/#'
                target='_blank'
                className='group relative'
              >
                <div className='absolute inset-0 bg-slate-800 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300'></div>
                <div className='relative p-2 sm:p-3 text-slate-400 hover:text-white transition-colors duration-300'>
                  <FaLinkedin className='w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7' />
                </div>
              </Link>
              <Link
                href='https://t.me/milad_jahedd'
                target='_blank'
                className='group relative'
              >
                <div className='absolute inset-0 bg-slate-800 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300'></div>
                <div className='relative p-2 sm:p-3 text-slate-400 hover:text-white transition-colors duration-300'>
                  <FaTelegram className='w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7' />
                </div>
              </Link>
            </div>
          </div>

          
          <div className='lg:w-1/2 xl:w-3/5 flex justify-center lg:justify-end order-1 lg:order-2 mb-8 md:mb-12 lg:mb-0'>
            <div className='relative w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] md:w-[350px] md:h-[350px] lg:w-[400px] lg:h-[400px]'>
             
              <div className='absolute inset-0 hidden sm:block'>
                <div className='absolute inset-0 border-2 border-amber-400/20 rounded-full animate-spin-slow'></div>
                <div className='absolute inset-6 sm:inset-8 border-2 border-purple-400/20 rounded-full animate-spin-slow-reverse'></div>
              </div>


              <div className='relative'>
                <div className='absolute inset-0 rounded-full bg-gradient-to-r from-amber-500/20 to-purple-500/20 blur-lg md:blur-xl opacity-30 md:opacity-50'></div>
                <div className='relative rounded-full overflow-hidden border-3 sm:border-4 border-slate-700/50 shadow-xl md:shadow-2xl shadow-slate-900/50'>
                  <Image
                    className='w-full h-full object-cover transition-transform duration-700'
                    src='/image/profile-pic (25).png'
                    alt='Milad Rezaei Jahed - Frontend Developer'
                    width={400}
                    height={400}
                    priority
                    sizes='(max-width: 640px) 250px, (max-width: 768px) 300px, (max-width: 1024px) 350px, 400px'
                  />
                </div>

                
                <div
                  className='absolute -bottom-2 -right-2 sm:-bottom-3 sm:-right-3 md:-bottom-4 md:-right-4 
                              bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold 
                              py-1.5 px-3 sm:py-2 sm:px-4 md:py-3 md:px-6 rounded-lg sm:rounded-xl md:rounded-xl 
                              shadow-lg md:shadow-2xl animate-bounce-slow'
                >
                  <div className='text-lg sm:text-xl md:text-2xl'>1+</div>
                  <div className='text-[8px] sm:text-xs'>Years Exp</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

     
      <div className='absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 hidden sm:block'>
        <div className='flex flex-col items-center gap-1 sm:gap-2'>
          <span className='text-xs sm:text-sm text-slate-400'>Scroll Down</span>
          <div className='w-5 h-8 sm:w-6 sm:h-10 border-2 border-slate-600 rounded-full flex justify-center'>
            <div className='w-1 h-2 sm:h-3 bg-amber-400 rounded-full mt-2 animate-bounce'></div>
          </div>
        </div>
      </div>

     
      <style jsx global>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes spin-slow-reverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }
        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 25s linear infinite;
        }
        .animate-spin-slow-reverse {
          animation: spin-slow-reverse 30s linear infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 2.5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}

export default Herosection;
