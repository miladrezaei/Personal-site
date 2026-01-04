import Image from 'next/image';
import Link from 'next/link';
import { CiUser } from 'react-icons/ci';
import { GrProjects } from 'react-icons/gr';
import { MdOutlineMailOutline } from 'react-icons/md';
import { RiCodeView } from "react-icons/ri";



function Header() {
  return (
    <div className='flex items-center justify-between rounded-2xl p-3 shadow-lg shadow-amber-200'>
      <div>
        <Image
          className=''
          src='/vercel.svg'
          alt='Vercel logomark'
          width={16}
          height={16}
        />
      </div>
      <div className='flex gap-3'>
        <Link
          className='p-3 flex items-center  text-slate-400 font-semibold rounded-xl'
          href='#About'
        >
          <CiUser className='w-5 h-5' />
          About Me
        </Link>
        <Link
          className='p-3 flex items-center  text-slate-400 font-semibold rounded-xl'
          href='#About'
        >
          <RiCodeView className='w-5 h-5' /> My Skills
        </Link>
        <Link
          className='p-3 flex items-center  text-slate-400 font-semibold rounded-xl'
          href='#About'
        >
          <GrProjects className='w-4 h-4' /> Project
        </Link>
        <Link
          className='p-3 flex items-center  text-slate-400 font-semibold rounded-xl'
          href='#About'
        >
          <MdOutlineMailOutline className='w-5 h-5' /> Contact
        </Link>
      </div>
      <div>
        <button className='hover:text-white hover:bg-amber-400 border text-amber-400 border-amber-400 rounded-2xl p-3'>
          <Link href='./dsdssd.pdf'>Download CV</Link>
        </button>
      </div>
    </div>
  );
}

export default Header;
