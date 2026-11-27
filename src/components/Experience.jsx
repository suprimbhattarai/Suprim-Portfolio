import React from "react";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import { experiences } from "../data/portfolio";

export default function Experience() {
  return (
    <section className="section section-muted" id="experience">
      <div className="content-wrap">
        <SectionHeading number="02" eyebrow="Where I have contributed" title={<>Experience in<br /><em>the real world.</em></>} description="Working with teams, shipping useful features, and learning what it takes to support software beyond the development environment." />
        <div className="experience-list">
          {experiences.map((item, index) => (
            <article className="experience-item reveal" key={item.company} style={{ "--reveal-delay": `${index * 100}ms` }}>
              <div className="experience-date"><span>{item.period}</span><i /></div>
              <div className="experience-main">
                <div className="experience-topline"><div><p className="company-location"><FiMapPin /> {item.location}</p><h3>{item.company}</h3><p className="experience-role">{item.role}</p></div><a className="round-link" href={item.website} target="_blank" rel="noreferrer" aria-label={`Visit ${item.company}`}><FiArrowUpRight /></a></div>
                <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
        <div className="experience-note reveal"><span className="note-rule" /> <span>Experience taught me to value clear communication, maintainable code, and reliable delivery.</span></div>
      </div>
    </section>
  );
}
