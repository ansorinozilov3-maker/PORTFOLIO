import { Hero } from './components/Hero';
import { Project } from './components/Project';
import { Works } from './components/Works';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <main>
        <Project />
        <Works />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
