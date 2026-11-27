import { useEffect } from "react";
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { FaSpotify, FaXTwitter, FaYoutube } from "react-icons/fa6";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Chess from "./components/Chess";
import Writing from "./components/Writing";
import Contact from "./components/Contact";
import { profile } from "./data/portfolio";
import { FaInstagram } from "react-icons/fa";

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" },
    );
    document
      .querySelectorAll(".reveal")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Chess />
        <Writing />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <p>Designed and built with intention by Suprim Bhattarai.</p>
          <div className="footer-links">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FiGithub />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
            </a>

            <a
              href={profile.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
            >
              <FaXTwitter />
            </a>

            <a
              href={profile.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <FaYoutube />
            </a>

            <a
              href={profile.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href={profile.spotify}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Spotify"
            >
              <FaSpotify />
            </a>

            <a href={`mailto:${profile.email}`} aria-label="Email">
              <FiMail />
            </a>

            <a href="#home" aria-label="Back to top">
              <FiArrowUpRight />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Suprim Bhattarai</span>
          <span>
            Built in Kathmandu, Nepal <span className="footer-dot">●</span>
          </span>
        </div>
      </footer>
    </div>
  );
}
