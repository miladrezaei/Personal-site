import About from '../../../components/About';
import Herosection from '../../../components/HeroSection';
import Servicess from '../../../components/Servicess';
import Skills from '../../../components/Skills';
import Project from '../../../components/Project';
import MyExperiences from '../../../components/MyExperiences';
import Contact from '../../../components/Contact';

import { getTranslation, pageMetadata } from '@/i18n/server';

export function generateMetadata({ params }) {
  return pageMetadata(params, 'home');
}

export default async function Home({ params }) {
  const { lang } = await params;
  const { t } = getTranslation(lang);
  return (
    <>
      <main>
        <Herosection />
        <About t={t} />
        <Skills />
        <Servicess t={t} lang={lang} />
        <Project/>
        <MyExperiences t={t} lang={lang} />
        <Contact/>
      </main>
    </>
  );
}
