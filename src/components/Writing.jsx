import React from "react";
import { FiBookOpen, FiFeather } from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import { writingIdeas } from "../data/portfolio";

export default function Writing() {
  return (
    <section className="section section-writing" id="writing">
      <div className="content-wrap">
        <SectionHeading number="07" eyebrow="The writing desk" title={<>Ideas worth<br /><em>keeping on paper.</em></>} description="A quiet corner for engineering notes, AI explorations, and thoughts gathered along the way." />
        <div className="writing-intro reveal"><span className="writing-stamp"><FiBookOpen /> FIELD NOTES · VOL. 01</span><p>This is my future home for blog posts and technical articles. I’m collecting ideas and turning lessons from projects and study into notes worth sharing.</p></div>
        <div className="book-shelf">
          {writingIdeas.map((item, index) => (
            <article className={`book-card book-card-${index + 1} reveal`} key={item.index} style={{ "--reveal-delay": `${index * 90}ms` }}>
              <div className="book-cover"><span className="book-cover-top">S. BHATTARAI <i>—</i> NOTEBOOK</span><span className="book-cover-number">{item.index}</span><span className="book-cover-mark">✳</span><span className="book-cover-bottom">THOUGHTS IN PROGRESS</span></div>
              <div className="book-copy"><span className="book-category">{item.category}</span><h3>{item.title}</h3><p>{item.description}</p><span className="draft-label"><FiFeather /> Drafting / planned</span></div>
            </article>
          ))}
        </div>
        <div className="writing-disclaimer reveal"><span className="writing-disclaimer-line" /><span>These are planned topics, not published articles. The shelf will grow as I write.</span></div>
      </div>
    </section>
  );
}
