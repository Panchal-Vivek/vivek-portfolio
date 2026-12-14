import React from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolio } from "../data/portfolio";

export default function Projects() {
  return (
    <section className="section-shell section-pad" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="03 / SELECTED WORK"
          title="Things I've built."
          description="A selection of projects that reflect what I enjoy working on."
        />

        <div className="projects-grid">
          {portfolio.projects.map((project) => (
            <article className="project-card panel" key={project.number}>
              <div className="project-card-top">
                <span className="project-number">{project.number}</span>
                <span className="project-type">{project.type}</span>
              </div>
              <div className="project-art">
                <span className="project-bracket">{"{"}</span>
                <span className="project-art-name">{project.name}</span>
                <span className="project-bracket">{"}"}</span>
              </div>
              <div className="project-content">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
                <a
                  className="project-link"
                  href={project.link}
                  target={project.link === "#" ? undefined : "_blank"}
                  rel={project.link === "#" ? undefined : "noreferrer"}
                  aria-label={`View ${project.name}`}
                >
                  View project <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}