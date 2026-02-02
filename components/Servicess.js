import { FaWordpress, FaCode } from 'react-icons/fa6';

function Servicess() {
  const services = [
    {
      id: 1,
      title: 'Front End Development',
      description:
        'Creating a modern and responsive user interface with the latest web technologies such as React and Next.js.',
      icon: FaCode,
      color: 'from-amber-500 to-amber-700',
      iconColor: 'text-amber-400',
      features: [
        'React/Next.js',
        'Tailwind CSS',
        'Responsive Design',
        'Performance Optimization',
      ],
    },
    {
      id: 2,
      title: 'WordPress Development',
      description:
        'Design and develop professional websites with WordPress, optimized for SEO and excellent user experience.',
      icon: FaWordpress,
      color: 'from-purple-500 to-purple-700',
      iconColor: 'text-purple-400',
      features: [
        'Custom Themes',
        'WooCommerce',
        'Elementor Pro',
        'SEO Optimization',
      ],
    },
  ];

  return (
    <section
      id='services'
      className='py-16 md:py-24 px-4 relative overflow-hidden'
    >
      
      <div className='absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-slate-900/50 to-transparent'></div>
      <div className='absolute -top-20 -right-20 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl'></div>
      <div className='absolute -bottom-20 -left-20 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl'></div>

      <div className='max-w-7xl mx-auto relative z-10'>
       
        <div className='text-center mb-12 md:mb-20'>
          <span
            className='inline-block px-4 py-2 text-sm font-semibold text-amber-400 
                         bg-amber-400/10 rounded-full border border-amber-400/20 mb-4'
          >
            My Services
          </span>
          <h2 className='text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6'>
            Professional <span className='text-amber-400'>Services</span>
          </h2>
          <p className='text-lg text-slate-300 leading-relaxed max-w-3xl mx-auto'>
            My Services Professional Services I have experience and have built
            many projects in both front-end and WordPress. So the cooperation we
            can have together is in these two fields, front-end and WordPress,
            and I hope we can experience good cooperation together.
          </p>
        </div>

       
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12'>
          <div className='space-y-8 order-2 lg:order-1'>
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  className='group bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/50 
                           p-6 md:p-8 hover:border-slate-600 transition-all duration-300 
                           hover:scale-[1.02] hover:shadow-2xl hover:shadow-slate-900/30'
                >
                
                  <div
                    className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${service.color}/10 
                                border border-slate-700/50 mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon
                      className={`w-10 h-10 md:w-12 md:h-12 ${service.iconColor}`}
                    />
                  </div>

                
                  <h3 className='text-2xl md:text-3xl font-bold text-white mb-4'>
                    {service.title}
                  </h3>

                  
                  <p className='text-slate-300/90 leading-relaxed mb-6'>
                    {service.description}
                  </p>

                 
                  <div className='space-y-3'>
                    {service.features.map((feature, index) => (
                      <div key={index} className='flex items-center gap-3'>
                        <div className='w-2 h-2 rounded-full bg-amber-400'></div>
                        <span className='text-slate-300 font-medium'>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

               
                  <div
                    className='absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent 
                                via-amber-500/50 to-transparent opacity-0 group-hover:opacity-100 
                                transition-opacity duration-300'
                  ></div>
                </div>
              );
            })}
          </div>

          
          <div className='order-1 lg:order-2'>
            <div className='sticky top-24 space-y-8'>
            
              <div className='grid grid-cols-2 gap-4'>
                <div className='bg-slate-800/30 rounded-xl p-6 border border-slate-700/30'>
                  <div className='text-3xl md:text-4xl font-bold text-amber-400 mb-2'>
                    30+
                  </div>
                  <div className='text-slate-300'>Projects Completed</div>
                </div>
                <div className='bg-slate-800/30 rounded-xl p-6 border border-slate-700/30'>
                  <div className='text-3xl md:text-4xl font-bold text-purple-400 mb-2'>
                    85%
                  </div>
                  <div className='text-slate-300'>Client Satisfaction</div>
                </div>
              </div>

           
              <div className='bg-slate-800/40 rounded-2xl p-6 md:p-8 border border-slate-700/50'>
                <h3 className='text-2xl font-bold text-white mb-6'>
                  My Process
                </h3>
                <div className='space-y-6'>
                  {[
                    'Discovery & Planning',
                    'Design & Development',
                    'Testing & Deployment',
                    'Support & Maintenance',
                  ].map((step, index) => (
                    <div key={index} className='flex items-center gap-4'>
                      <div
                        className='flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br 
                                    from-amber-500/20 to-purple-500/20 border border-slate-700 
                                    flex items-center justify-center'
                      >
                        <span className='text-amber-400 font-bold'>
                          {index + 1}
                        </span>
                      </div>
                      <div>
                        <h4 className='text-white font-semibold'>{step}</h4>
                        <p className='text-sm text-slate-400'>
                          Detailed phase with client collaboration
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

             
              <div
                className='bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl 
                            p-6 md:p-8 border border-slate-700/50 text-center'
              >
                <h3 className='text-2xl font-bold text-white mb-4'>
                  Ready to Start?
                </h3>
                <p className='text-slate-300 mb-6'>
                  Let&apos;s discuss your project requirements
                </p>
                <button
                  className='px-8 py-3 bg-gradient-to-r from-amber-500 to-amber-600 
                                text-white font-semibold rounded-xl hover:from-amber-600 
                                hover:to-amber-700 transition-all duration-300 hover:scale-105 
                                active:scale-95 shadow-lg hover:shadow-xl'
                >
                  Get In Touch
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Servicess;
