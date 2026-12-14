import Background from './Background.jsx';
import Header from './Header.jsx';
import Hero from './Hero.jsx';
import About from './About.jsx';
import Projects from './Projects.jsx';
import Contact from './Contact.jsx';
import Footer from './Footer.jsx';
import { useInPageLinks, useReveal } from '../hooks.js';

function App() {
    useReveal();
    useInPageLinks();

    return (
        <>
            <Background />
            <a href="#main" className="skip-link">Skip to content</a>
            <Header />
            <main id="main">
                <Hero />
                <About />
                <Projects />
                <Contact />
            </main>
            <Footer />
        </>
    );
}

export default App;
