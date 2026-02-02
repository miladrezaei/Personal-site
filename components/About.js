import Image from 'next/image';

function About() {
  return (
    <section
      id='aboutme'
      className='relative py-20 md:py-32 px-4 md:px-8 overflow-hidden'
    >
      <div className='absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-amber-500/10 to-transparent'></div>
      <div className='absolute -top-20 -right-20 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl'></div>
      <div className='absolute -bottom-20 -left-20 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl'></div>
      <div className='max-w-7xl mx-auto'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center'>
          <div className='order-2 lg:order-1 flex justify-center lg:justify-end'>
            <div className='relative group max-w-md'>
              <div className='absolute -inset-4 bg-gradient-to-r from-amber-500/20 to-purple-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
              <div className='relative rounded-2xl overflow-hidden'>
                <div className='absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-amber-400 rounded-tl-2xl -mt-2 -ml-2'></div>
                <div className='absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-amber-400 rounded-tr-2xl -mt-2 -mr-2'></div>
                <div className='absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-amber-400 rounded-bl-2xl -mb-2 -ml-2'></div>
                <div className='absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-amber-400 rounded-br-2xl -mb-2 -mr-2'></div>
                <div className='relative rounded-2xl overflow-hidden border-2 border-slate-700/50'>
                  <Image
                    className='w-full h-auto object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105'
                    src='/image/milad-rezaei-jahed.jpg'
                    alt='Milad Rezaei Jahed'
                    width={500}
                    height={500}
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
          <div className='order-1 lg:order-2'>
            <div className='max-w-2xl'>
              <span className='inline-block px-4 py-2 text-sm font-semibold text-amber-400 bg-amber-400/10 rounded-full border border-amber-400/20 mb-6'>
                Get to know me
              </span>

              <h2 className='text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6'>
                About <span className='text-amber-400'>Me</span>
              </h2>

              <h3 className='text-2xl md:text-3xl font-bold text-amber-300 mb-8'>
                Milad Rezaei Jahed
              </h3>

              <div className='space-y-6'>
                <p className='text-lg text-slate-300 leading-relaxed'>
                  Hello, I’m Milad, a Master’s student in E‑Commerce. I’m
                  currently 25 years old. I started my professional journey in
                  2021 (1400 in the Persian calendar). At first, I worked with
                  WordPress as a WordPress designer and developer. From the very
                  beginning, I was interested in front‑end development and eager
                  to learn skills in this field.
                </p>

                <p className='text-lg text-slate-300 leading-relaxed'>
                  Gradually, I expanded my expertise until I finally became able
                  to build both large and small projects with React and Next.js,
                  and to be useful in this domain. To me, the world of front‑end
                  is like a planet that draws me away from Earth and immerses me
                  completely.
                </p>

                <div className='grid grid-cols-2 gap-4 pt-6 border-t border-slate-700/50'>
                  <div>
                    <h4 className='text-amber-400 font-bold text-xl mb-2'>
                      Frontend
                    </h4>
                    <p className='text-slate-300'>React, Next.js, JavaScript</p>
                  </div>
                  <div>
                    <h4 className='text-amber-400 font-bold text-xl mb-2'>
                      Styling
                    </h4>
                    <p className='text-slate-300'>Tailwind, Matrial Ui, Bootstrap</p>
                  </div>
                </div>
              </div>
              <div className='flex flex-wrap gap-4 mt-10'>
                <a
                  href='#contact'
                  className='px-8 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold rounded-xl hover:from-amber-600 hover:to-amber-700 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl'
                >
                  Get In Touch
                </a>
                <a
                  href='#projects'
                  className='px-8 py-3 border-2 border-amber-500 text-amber-500 font-semibold rounded-xl hover:bg-amber-500 hover:text-white transition-all duration-300 hover:scale-105 active:scale-95'
                >
                  View Projects
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
