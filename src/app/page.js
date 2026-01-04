import About from '../../components/About';
import Header from '../../components/Header';
import Herosection from '../../components/HeroSection';

export default function Home() {
  return (
    <>
      <header>
        <Header />
      </header>
      <main>
        <Herosection />
        <About />
      </main>
      <footer></footer>
    </>
  );
}
