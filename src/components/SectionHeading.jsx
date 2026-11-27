import React from "react";

export default function SectionHeading({ eyebrow, title, description, light = false, number }) {
  return (
    <div className={`section-heading reveal${light ? " section-heading-light" : ""}`}>
      <div className="section-kicker">{number && <span className="section-number">{number}</span>}<span>{eyebrow}</span></div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
