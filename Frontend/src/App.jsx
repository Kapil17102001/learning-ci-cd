import Experience from './components/Experience';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import SelectedWork from './components/SelectedWork';
import SkillsAndCredentials from './components/SkillsAndCredentials';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F5F4F0] text-[#141413]">
      <Header />
      <main>
        <Hero />
        <SelectedWork />
        <Experience />
        <SkillsAndCredentials />
      </main>
      <Footer />
    </div>
  );
}
