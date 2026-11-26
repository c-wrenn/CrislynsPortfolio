import "./Home.css";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

import Hero from "../Hero/Hero";
import Projects from "../Projects/Projects";
import About from "../About/About";
import Skills from "../Skills/Skills";
import Contact from "../Contact/Contact";

function Home() {
  return (
    <main>
      <Navbar />

      <Hero />
      <Projects />
      <About />
      <Skills />
      <Contact />

      <Footer />
    </main>
  );
}

export default Home;
