import Image from 'next/image';
import Link from 'next/link';
import { FaGithub, FaLinkedin, FaTelegram } from 'react-icons/fa';

function Herosection() {
  return (
    <section className='mt-7 flex flex-col lg:flex-row justify-between items-center min-h-[80vh] px-4 md:px-8 lg:px-16'>
      <div className='lg:w-1/2 xl:w-2/5 flex flex-col gap-6 text-center lg:text-left'>
        <div>
          <h4 className='text-xl text-amber-400 mb-2'>Hi, my name is</h4>
          <h1 className='text-4xl md:text-6xl lg:text-7xl font-bold text-slate-500'>
            Milad
          </h1>
        </div>

        <h2 className='text-2xl md:text-3xl text-slate-400 font-bold'>
          I am a front-end programmer.
        </h2>

        <p className='text-lg text-slate-300 leading-relaxed'>
          I am a web developer with 1 year of experience in React and Next. I
          have a strong foundation in front-end development and am skilled in
          creating user-friendly and responsive web applications using React and
          Next.
        </p>
        <div className='flex flex-wrap gap-4 justify-center lg:justify-start mt-4'>
          <Link
            href='#contact'
            className='border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white font-semibold px-6 py-3 rounded-lg transition-colors'
          >
            Contact Me
          </Link>
          <Link
            href='/projects'
            className='border border-slate-600 text-slate-300 hover:bg-slate-800 font-semibold px-6 py-3 rounded-lg transition-colors'
          >
            View Projects
          </Link>
        </div>
        <div className='flex gap-4 justify-center lg:justify-start mt-6'>
          <Link href='https://github.com/yourusername' target='_blank'>
            <div className='text-slate-400 hover:text-white transition-colors'>
              <FaGithub className='w-6 h-6' />
            </div>
          </Link>
          <Link href='https://linkedin.com/in/yourusername' target='_blank'>
            <div className='text-slate-400 hover:text-white transition-colors'>
              <FaLinkedin className='w-6 h-6' />
            </div>
          </Link>
          <Link href='tel.me/'>
            <div className='text-slate-400 hover:text-white transition-colors'>
              <FaTelegram className='w-6 h-6' />
            </div>
          </Link>
        </div>
      </div>

      <div className='lg:w-1/2 xl:w-3/5 flex justify-center lg:justify-end mt-12 lg:mt-0'>
        <div className='relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]'>
          <Image
            className='rounded-full shadow-xl shadow-slate-900/50 border-8 border-slate-800'
            src='/image/profile-pic (25).png'
            alt='Profile Picture'
            width={400}
            height={400}
            priority
          />

          {/* <div className='absolute top-4 right-4 w-16 h-16 not-last-of-type:rounded-full '>
            <Image
              src='/image/icons/react.svg'
              alt='React'
              width={40}
              height={40}
            />
          </div>

          <div className='absolute bottom-4 left-4 w-16 h-16  rounded-full'>
            <Image
              src='/image/icons/next-js.svg'
              alt='Next.js'
              width={40}
              height={40}
            />
          </div>
          <div className='absolute top-9 left-4 w-16 h-16  rounded-full'>
            <Image
              src='/image/icons/html.png'
              alt='Next.js'
              width={40}
              height={40}
            />
          </div>
          <div className='absolute bottom-4 right-0 w-16 h-16  rounded-full'>
            <Image
              src='/image/icons/CSS.svg'
              alt='Next.js'
              width={40}
              height={40}
            />
          </div>
          <div className='absolute bottom-45 left-95 w-16 h-16  rounded-full'>
            <Image
              src='/image/icons/JavaScript.png'
              alt='Next.js'
              width={40}
              height={40}
            />
          </div>
          <div className='absolute bottom-45 left-0 w-16 h-16  rounded-full'>
            <Image
              src='/image/icons/Tailwind.svg'
              alt='Next.js'
              width={40}
              height={40}
            />
          </div>
          <div className='absolute top-92 right-45 w-16 h-16  rounded-full'>
            <Image
              src='/image/icons/git.svg'
              alt='Next.js'
              width={40}
              height={40}
            />
          </div> */}
        </div>
      </div>
    </section>
  );
}

export default Herosection;
