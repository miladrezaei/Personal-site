import Image from 'next/image';

function About() {
  return (
    <section
      id='aboutme'
      className='flex flex-col md:flex-row justify-around items-center gap-8 mt-15'
    >
      <div className='w-full md:w-auto flex justify-center order-2 md:order-1'>
        <Image
          className='w-60 h-60 md:w-100 md:h-100 rounded-2xl'
          src='/image/milad-rezaei-jahed.jpg'
          alt='profile'
          width={400}
          height={400}
        />
      </div>
      <div className='w-full md:w-1/2 px-4 text-center md:text-left order-1 md:order-2'>
        <h2 className='text-4xl font-bold md:text-7xl mb-4 text-amber-400'>
          ABOUT ME
        </h2>
        <p className='text-slate-500 mb-4 text-lg md:text-xl font-bold'>
          Milad Rezaei Jahed
        </p>
        <p className='text-justify text-sm md:text-base text-slate-300'>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Porro
          assumenda, praesentium enim quod fuga incidunt minus sapiente! Quae
          quo quibusdam modi dicta delectus at, ipsum ipsa optio veniam,
          suscipit corporis.Lorem ipsum dolor sit amet consectetur, adipisicing
          elit. Porro assumenda, praesentium enim quod fuga incidunt minus
          sapiente! Quae quo quibusdam modi dicta delectus at, ipsum ipsa optio
          veniam, suscipit corporis.Lorem ipsum dolor sit amet consectetur,
          adipisicing elit. Porro assumenda, praesentium enim quod fuga incidunt
          minus sapiente! Quae quo quibusdam modi dicta delectus at, ipsum ipsa
          optio veniam, suscipit corporis.Lorem ipsum dolor sit amet
          consectetur, adipisicing elit. Porro assumenda, praesentium enim quod
          fuga incidunt minus sapiente! Quae quo quibusdam modi dicta delectus
          at, ipsum ipsa optio veniam, suscipit corporis.
        </p>
      </div>
    </section>
  );
}

export default About;
