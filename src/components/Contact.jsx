import React from "react";
import {
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import { profile } from "../data/portfolio";

export default function Contact() {
  return (
    <section className="section section-contact" id="contact">
      <div className="content-wrap">
        <SectionHeading
          number="08"
          eyebrow="Start a conversation"
          title={
            <>
              Good ideas begin
              <br />
              <em>with a hello.</em>
            </>
          }
          description="Interested in collaborating, discussing a project, or connecting around computer science and AI? I’d be glad to hear from you."
        />
        <div className="contact-layout">
          <div className="contact-main reveal">
            <span className="contact-label">HAVE A PROJECT OR AN IDEA?</span>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email} <FiArrowUpRight />
            </a>
            <a
              className="button button-primary contact-button"
              href={`mailto:${profile.email}?subject=Hello%20Suprim`}
            >
              Send me an email <FiArrowUpRight />
            </a>
          </div>
          <div className="contact-details reveal">
            <div className="contact-detail">
              <span>
                <FiMapPin />
              </span>
              <div>
                <small>LOCATION</small>
                <strong>{profile.location}</strong>
              </div>
            </div>
            <a
              className="contact-detail"
              href={`https://wa.me/${profile.phone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                <FiPhone />
              </span>
              <div>
                <small>WHATSAPP</small>
                <strong>{profile.phone}</strong>
              </div>
              <FiArrowUpRight className="detail-arrow" />
            </a>
            <a
              className="contact-detail"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <span>
                <FiLinkedin />
              </span>
              <div>
                <small>LINKEDIN</small>
                <strong>Connect professionally</strong>
              </div>
              <FiArrowUpRight className="detail-arrow" />
            </a>
            <a
              className="contact-detail"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <span>
                <FiGithub />
              </span>
              <div>
                <small>GITHUB</small>
                <strong>Explore my code</strong>
              </div>
              <FiArrowUpRight className="detail-arrow" />
            </a>
          </div>
        </div>
        <div className="contact-bottom reveal">
          <span>
            Based in Kathmandu, Nepal · Open to meaningful connections
          </span>
        </div>
      </div>
    </section>
  );
}
