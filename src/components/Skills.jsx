import React from "react";
import {
  FiCode,
  FiCpu,
  FiDatabase,
  FiServer,
  FiTerminal,
} from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import { skillGroups } from "../data/portfolio";

const icons = [
  <FiCode />,
  <FiTerminal />,
  <FiServer />,
  <FiDatabase />,
  <FiCpu />,
];

export default function Skills() {
  return (
    <section className="section section-skills" id="skills">
      <div className="content-wrap">
        <SectionHeading
          number="04"
          eyebrow="Technical toolkit"
          title={
            <>
              A broad stack.
              <br />
              <em>A learning mindset.</em>
            </>
          }
          description="Tools and concepts I have worked with across projects, professional experience, and independent learning."
        />
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <article
              className="skill-panel reveal"
              key={group.label}
              style={{ "--reveal-delay": `${index * 70}ms` }}
            >
              <div className="skill-panel-head">
                <span className="skill-icon">{icons[index]}</span>
                <span className="skill-index">0{index + 1}</span>
              </div>
              <h3>{group.label}</h3>
              <p>{group.subtitle}</p>
              <div className="skill-chips">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="skills-foot reveal">
          <span className="skills-foot-symbol">✳</span>
          <p>
            My approach is to choose tools thoughtfully, understand the
            fundamentals beneath them, and keep learning as the ecosystem
            evolves.
          </p>
        </div>
      </div>
    </section>
  );
}
