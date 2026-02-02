import Image from 'next/image';
import { myexperiences } from '../template/myexperiences';

function MyExperiences() {
  return (
    <section
      id='MyExperiences'
      className='flex flex-col justify-center items-center px-4 py-12'
    >
      <div className='max-w-6xl w-full'>
        <div className='text-center mb-12 md:mb-16'>
          <h2 className='text-4xl text-amber-400 md:text-5xl lg:text-6xl font-bold mb-4'>
            My Experiences
          </h2>
          <p className='text-lg text-slate-300 leading-relaxed max-w-3xl mx-auto px-4'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium
            consectetur praesentium obcaecati! Omnis odio totam nostrum, harum
            accusantium veritatis debitis sapiente aliquam laudantium voluptate
            incidunt corporis itaque, dicta suscipit neque?
          </p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8'>
          {myexperiences.map(
            ({
              id,
              jobTitle,
              companyName,
              logo,
              tools,
              description,
              started,
              end,
            }) => (
              <div
                key={id}
                className='bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 md:p-8 
                         shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-amber-300/90
                         hover:scale-[1.02] group relative'
              >
                <div className='flex items-start justify-between mb-6'>
                  <div
                    className='relative w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden 
                                bg-slate-900/50 border border-slate-600 p-2'
                  >
                    <Image
                      src={logo}
                      alt={companyName}
                      fill
                      className='object-contain p-1'
                      sizes='(max-width: 768px) 80px, 100px'
                    />
                  </div>
                  <div className='text-right'>
                    <span
                      className='inline-block px-3 py-1 text-xs md:text-sm 
                                   bg-slate-900/70 text-slate-300 rounded-full 
                                   border border-slate-600'
                    >
                      {started} - {end}
                    </span>
                  </div>
                </div>
                <div className='space-y-4'>
                  <div>
                    <h3 className='text-xl md:text-2xl font-bold text-white mb-1'>
                      {jobTitle}
                    </h3>
                    <p className='text-lg md:text-xl text-amber-400 font-medium'>
                      {companyName}
                    </p>
                  </div>

                  <p className='text-slate-400 leading-relaxed text-sm md:text-base'>
                    {description || 'No description available'}
                  </p>
                  {tools && Array.isArray(tools) && tools.length > 0 && (
                    <div className='pt-4 border-t border-slate-700/50'>
                      <p className='text-slate-400 text-sm mb-2'>
                        Technologies Used:
                      </p>
                      <div className='flex flex-wrap gap-2'>
                        {tools.map((tool, index) => (
                          <span
                            key={index}
                            className='px-3 py-1 text-xs md:text-sm bg-slate-900/50 
                                     text-slate-300 rounded-lg border border-slate-700
                                     hover:bg-slate-800 transition-colors'
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div
                  className='absolute inset-0 rounded-2xl border-2 border-transparent 
                              group-hover:border-amber-500/20 pointer-events-none 
                              transition-all duration-300'
                />
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

export default MyExperiences;
