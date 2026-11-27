import React from "react";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiDownload,
  FiMapPin,
} from "react-icons/fi";
import { profile } from "../data/portfolio";
import profilePhoto from "../assets/profilepic.png";

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-wrap">
        <div className="hero-copy">
          {/* <div className="eyebrow-pill">
            <span className="availability-dot" /> COMPUTER SCIENCE · FULL STACK
            DEVELOPMENT · AI ENTHUSIAST
          </div> */}
          <p className="hero-pretitle">Hello, I’m</p>
          <h1>
            Suprim
            <br />
            <span>Bhattarai.</span>
          </h1>
          <p className="hero-role">
            Software Developer <span>/</span> Computer Science Student{" "}
            <span>/</span> Aspiring Researcher
          </p>
          <p className="hero-description">
            I build thoughtful digital products, work across the full stack, and
            explore how AI can make technology more useful. Currently learning,
            shipping, and looking ahead to graduate study.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <FiArrowUpRight />
            </a>
            <a
              className="button button-secondary"
              href={profile.resume}
              download
            >
              <FiDownload /> Download CV
            </a>
          </div>
          <div className="hero-meta">
            <span>
              <FiMapPin /> Kathmandu, Nepal
            </span>
            <span className="meta-divider" />
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <FiArrowUpRight />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub <FiArrowUpRight />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-orbit orbit-one" aria-hidden="true" />
          <div className="portrait-orbit orbit-two" aria-hidden="true" />
          <div className="portrait-frame">
            <img src={profilePhoto} alt="Portrait of Suprim Bhattarai" />
            <div className="portrait-caption">
              <span>FIG. 01</span>
              <span>Curiosity in progress</span>
            </div>
          </div>
          <div className="floating-note note-code">
            <span className="note-symbol">{`{ }`}</span>
            <span>
              <strong>Full stack</strong>
              <small>From interface to infrastructure</small>
            </span>
          </div>
          <div className="floating-note note-ai">
            <span className="ai-spark">✳</span>
            <span>
              <strong>Exploring AI</strong>
              <small>RAG · LLM · Automation · MCP</small>
            </span>
          </div>
          <div className="visual-index">
            01 <i /> 09
          </div>
        </div>
      </div>
      <a className="scroll-cue" href="#about">
        <span>SCROLL TO EXPLORE</span>
        <FiArrowDown />
      </a>
      <div className="hero-side-note">BUILD · LEARN · ITERATE</div>
    </section>
  );
}
