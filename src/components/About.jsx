import React from "react";
import { GraduationCap, MapPin, Code2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolio } from "../data/portfolio";

export default function About() {
  return (
    <section className="section-shell section-pad" id="about">
      <div className="container">
        <SectionHeading
          eyebrow="01 / ABOUT ME"
          title="A little about my journey."
          description="Curiosity drives me. Building useful things keeps me going."
        />

        <div className="about-grid">
          <div className="about-main panel">
            <span className="panel-index">WHO I AM</span>
            <h3>Turning ideas into <span className="accent">working software.</span></h3>
            <p>{portfolio.about}</p>
          </div>

          <div className="about-facts">
            <div className="fact-card panel">
              <GraduationCap size={21} />
              <div>
                <span>EDUCATION</span>
                <strong>B.Tech — Computer Science</strong>
                <small>Alliance University, Bengaluru</small>
              </div>
            </div>
            <div className="fact-card panel">
              <Code2 size={21} />
              <div>
                <span>FOCUS</span>
                <strong>Backend & Full Stack</strong>
                <small>Java · Spring Boot · React</small>
              </div>
            </div>
            <div className="fact-card panel">
              <MapPin size={21} />
              <div>
                <span>LOCATION</span>
                <strong>{portfolio.location}</strong>
                <small>Open to opportunities</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}