import React from "react";
import { FiAward, FiBookOpen, FiMapPin } from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import { education } from "../data/portfolio";

export default function Education() {
  return (
    <section className="section section-education" id="education">
      <div className="content-wrap">
        <SectionHeading
          number="05"
          eyebrow="Academic journey"
          title={
            <>
              The foundation
              <br />
              <em>behind the work.</em>
            </>
          }
          description="My formal education in computer science, from secondary school through my current undergraduate studies."
        />
        <div className="education-timeline">
          {education.map((item, index) => (
            <article
              className={`education-card reveal${index === 0 ? " education-current" : ""}`}
              key={item.qualification}
              style={{ "--reveal-delay": `${index * 100}ms` }}
            >
              <div className="education-marker">
                <span>{index === 0 ? <FiBookOpen /> : <FiAward />}</span>
              </div>
              <div className="education-body">
                <div className="education-top">
                  <span className="education-level">{item.level}</span>
                  <span className="education-period">{item.period}</span>
                </div>
                <h3>{item.qualification}</h3>
                <p className="education-institution">{item.institution}</p>
                <p className="education-location">
                  <FiMapPin /> {item.location}
                </p>
                <p className="education-detail">{item.detail}</p>
                <span
                  className={`education-result${item.result === "In progress" ? " result-progress" : ""}`}
                >
                  {item.result}
                </span>
              </div>
            </article>
          ))}
        </div>
        <div className="graduate-note reveal">
          <div className="graduate-note-icon">✳</div>
          <div>
            <span className="graduate-eyebrow">Looking ahead</span>
            <h3>Graduate study in CS</h3>
            <p>
              My long term goal is to pursue an MS or PhD in Computer Science,
              deepen my research capabilities, and explore AI through rigorous
              academic work.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
