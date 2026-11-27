import React from "react";
import { FiArrowUpRight, FiExternalLink } from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <section className="section section-projects" id="projects">
      <div className="content-wrap">
        <SectionHeading number="03" eyebrow="Selected work" title={<>Things I’ve<br /><em>helped bring to life.</em></>} description="A selection of commercial, client-facing, and learning projects spanning full-stack engineering, real-time applications, and AI." />
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className={`project-card reveal${index === 0 ? " project-card-featured" : ""}`} key={project.name} style={{ "--reveal-delay": `${(index % 3) * 80}ms` }}>
              <a className="project-image" href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}>
                <img src={project.image} alt={project.imageAlt} loading="lazy" />
                <span className="project-image-index">{project.number}</span>
                <span className="project-image-link"><FiExternalLink /></span>
              </a>
              <div className="project-content">
                <div className="project-meta"><span>{project.type}</span><span className="project-note">{project.note}</span></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <a className="project-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <FiArrowUpRight /></a>
              </div>
            </article>
          ))}
        </div>
        <div className="projects-bottom reveal"><span>More code, experiments, and repositories</span><a className="text-link" href="https://github.com/suprimbhattarai" target="_blank" rel="noreferrer">Explore GitHub <FiArrowUpRight /></a></div>
      </div>
    </section>
  );
}
