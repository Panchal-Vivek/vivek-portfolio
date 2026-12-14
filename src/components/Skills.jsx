import React from "react";
import { Braces } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolio } from "../data/portfolio";

export default function Skills() {
  const groups = [...new Set(portfolio.skills.map((skill) => skill.category))];

  return (
    <section className="section-shell section-pad section-alt" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="02 / TECH STACK"
          title="Tools of my trade."
          description="Technologies I use to design, develop, and ship applications."
        />

        <div className="skill-groups">
          {groups.map((group) => (
            <div className="skill-group panel" key={group}>
              <div className="skill-group-title">
                <Braces size={18} />
                <h3>{group}</h3>
              </div>
              <div className="skill-list">
                {portfolio.skills
                  .filter((skill) => skill.category === group)
                  .map((skill) => (
                    <span className="skill-chip" key={skill.name}>
                      <span className="chip-dot" />
                      {skill.name}
                    </span>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}