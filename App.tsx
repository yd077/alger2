import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SchoolPresentation from './components/SchoolPresentation';
import Features from './components/Features';
import StudentLife from './components/StudentLife';
import Programs from './components/Programs';
import Admissions from './components/Admissions';
import NewsSection from './components/NewsSection';
import Testimonials from './components/Testimonials';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import Assistant from './components/Assistant';

function App() {
  return (
    <div className="min-h-screen bg-alger-cream selection:bg-alger-gold selection:text-white overflow-hidden">
      <Navbar />
      <main>
        <Hero />
        <SchoolPresentation />
        <Features />
        <StudentLife />
        <Programs />
        <Admissions />
        <NewsSection />
        <Testimonials />
        <CallToAction />
      </main>
      <Footer />
      <Assistant />
    </div>
  );
}

export default App;