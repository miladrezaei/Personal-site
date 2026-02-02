import About from '../../components/About';
import Herosection from '../../components/HeroSection';
import Servicess from '../../components/Servicess';
import Skills from '../../components/Skills';
import Project from '../../components/Project';
import MyExperiences from '../../components/MyExperiences';
import Contact from '../../components/Contact';

export default function Home() {
  return (
    <>
      <main>
        <Herosection />
        <About />
        <Skills />
        <Servicess/>
        <Project/>
        <MyExperiences/>
        <Contact/>
      </main>
    </>
  );
}
