import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import Principal from './components/Principal';
import Gallery from './components/Gallery';
import ToolsHub from './tools/ToolsHub';
import News from './components/News';
import Admissions from './components/Admissions';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Programs />
        <ToolsHub />
        <News />
        <Principal />
        <Gallery />
        <Admissions />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
