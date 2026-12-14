import React from "react";
import { ArrowUpRight, Mail, Phone, Github, Linkedin } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolio } from "../data/portfolio";
export default function Contact() {
  return (
    <section className="section-shell section-pad section-alt" id="contact">
      <div className="container">
        <SectionHeading
          eyebrow="04 / CONTACT"
          title="Have a project in mind?"
          description="I'm open to entry-level opportunities, collaborations, and interesting conversations."
        />

        <div className="contact-panel panel">
          <div>
            <span className="panel-index">LET'S CONNECT</span>
            <h3>Let's build something <span className="accent">meaningful.</span></h3>
            <p>Have an opportunity or just want to say hello? My inbox is open.</p>
          </div>

          <div className="contact-actions">
            <a className="button button-primary" href={`mailto:${portfolio.email}?subject=Hello%20Vivek`}>
              <Mail size={17} /> Send an email <ArrowUpRight size={17} />
            </a>
            <a className="button button-outline" href={`tel:${portfolio.phone}`}>
              <Phone size={17} /> Call me
            </a>

          <a
            className="button button-primary"
            href={portfolio.resume}
            download="Vivek-Panchal-Resume.pdf"
            >
            Download Resume <ArrowUpRight size={17} />
          </a>
          </div>

          <div className="contact-socials">
            <a href={portfolio.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href={portfolio.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  );
}