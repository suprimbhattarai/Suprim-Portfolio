import React from "react";
import { FiArrowUpRight, FiBookOpen, FiCpu, FiLayers } from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import { profile } from "../data/portfolio";

const interests = [
  {
    icon: <FiLayers />,
    title: "Full-stack engineering",
    text: "Designing and connecting interfaces, APIs, databases, and cloud infrastructure.",
  },
  {
    icon: <FiCpu />,
    title: "Applied AI",
    text: "Exploring LLM-powered applications, Automations, RAG, and the Model Context Protocols.",
  },
  {
    icon: <FiBookOpen />,
    title: "Research mindset",
    text: "Building stronger fundamentals and preparing for future graduate study in computer science.",
  },
];

export default function About() {
  return (
    <section className="section section-about" id="about">
      <div className="content-wrap">
        <SectionHeading
          number="01"
          eyebrow="A little about me"
          title={
            <>
              Engineering with
              <br />
              <em>curiosity and purpose.</em>
            </>
          }
          description="A developer’s toolkit, a student’s mindset, and an interest in the ideas shaping technology."
        />
        <div className="about-layout">
          <div className="about-story reveal">
            <p className="lead-copy">
              I’m a computer science student and junior full stack developer
              based in Kathmandu, Nepal.
            </p>
            <p>
              My experience has taken me from building backend APIs to
              delivering complete, client-facing products. I enjoy understanding
              how the pieces fit together, the interface people use, the
              systems behind it, and the infrastructure that keeps it running.
            </p>
            <p>
              Alongside software engineering, I’m increasingly drawn to
              generative AI and the ways intelligent systems can solve practical
              problems. My longer-term ambition is to pursue graduate study in
              computer science, strengthen my research
              foundations, and contribute to meaningful work in the field.
            </p>
            <a
              className="text-link"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn <FiArrowUpRight />
            </a>
          </div>
          <div className="interest-stack">
            {interests.map((item, index) => (
              <article
                className="interest-card reveal"
                key={item.title}
                style={{ "--reveal-delay": `${index * 90}ms` }}
              >
                <div className="interest-icon">{item.icon}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
                <span className="interest-count">0{index + 1}</span>
              </article>
            ))}
          </div>
        </div>
        <div className="about-footnote reveal">
          <span className="footnote-line" />{" "}
          <span>
            What drives me: learning deeply, building carefully, and staying
            open to better questions.
          </span>
        </div>
      </div>
    </section>
  );
}
