import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Schedule from './components/Schedule';
import Prizes from './components/Prizes';
import Rules from './components/Rules';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Schedule />
        <Prizes />
        <Rules />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
