
import { useEffect, useState } from "react";
import "./Jate.css";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

// When you have screenshots, put them in src/assets and import them:
//   import home from "./assets/cybermart-home.png";
// then add them here:
//   { src: home, alt: "CyberMart home page", caption: "Home page" }
const screenshots = [];

const technologies = ["React", "JavaScript", "Vite", "Props", "Components", "CSS"];

function Jate() {
  const [active, setActive] = useState(null); // index of open screenshot, or null

  const close = () => setActive(null);
  const next = () => setActive((i) => (i + 1) % screenshots.length);
  const prev = () =>
    setActive((i) => (i - 1 + screenshots.length) % screenshots.length);

  // Keyboard controls while the lightbox is open
  useEffect(() => {
    if (active === null) return;

    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <>
      <Navbar />
      <main className="jate">
      <div className="j-wrap">
        <a className="j-back" href="/">
          Back to projects
        </a>

        <header className="j-header">
          <h1>JATE</h1>
          <a
            className="j-github"
            href="https://github.com/c-wrenn/JATE-PWA"
            target="_blank"
            rel="noreferrer"
            aria-label="View JATE on GitHub"
          >
            <img src="https://skillicons.dev/icons?i=github" alt="GitHub" />
          </a>
        </header>

        <p className="j-summary">
          CyberMart is an online store for buying computer parts. It's a full
          React project built from reusable components that pass data to each
          other with props.
        </p>

        <section className="j-section">
          <h2>Technologies used</h2>
          <ul className="j-tech">
            {technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </section>

        <section className="j-section">
          <h2>Screenshots</h2>

          <div className="j-gallery">
            {screenshots.length === 0
              ? [1, 2, 3].map((n) => (
                  <div className="j-placeholder" key={n} style={{ "--i": n }}>
                    Screenshot coming soon
                  </div>
                ))
              : screenshots.map((shot, i) => (
                  <button
                    key={shot.src}
                    className="j-thumb"
                    style={{ "--i": i }}
                    onClick={() => setActive(i)}
                    aria-label={`Open screenshot: ${shot.alt}`}
                  >
                    <img src={shot.src} alt={shot.alt} />
                    <span className="j-thumb-label">View</span>
                  </button>
                ))}
          </div>
        </section>
      </div>

      {active !== null && (
        <div
          className="j-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot viewer"
          onClick={close}
        >
          <button
            className="j-nav j-prev"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous screenshot"
          >
            ‹
          </button>

          {/* key forces the animation to replay on each new image */}
          <figure key={active} onClick={(e) => e.stopPropagation()}>
            <img src={screenshots[active].src} alt={screenshots[active].alt} />
            {screenshots[active].caption && (
              <figcaption>{screenshots[active].caption}</figcaption>
            )}
          </figure>

          <button
            className="j-nav j-next"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next screenshot"
          >
            ›
          </button>

          <button className="j-close" onClick={close} aria-label="Close viewer">
            ×
          </button>
        </div>
      )}
      </main>
      <Footer />
    </>
  );
}

export default Jate;
