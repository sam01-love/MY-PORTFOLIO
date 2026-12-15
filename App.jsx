// src/App.jsx
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import WhyMe from './pages/WhyMe';
import Contact from './pages/Contact';

export default function App() {
    return (
        <>
            <Navbar />
            <main>
                {/* We render all sections on one page for smooth scrolling */}
                <Hero />
                <About />
                <Skills />
                <Projects />
                <WhyMe />
                <Contact />
            </main>
            <Footer />
        </>
    );
}