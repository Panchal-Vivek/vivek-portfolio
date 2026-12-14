import React from "react";
import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { portfolio } from "../data/portfolio";

export default function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-grid container">
        <div className="hero-copy">
          <div className="status-pill">
            <span className="status-dot" />
            AVAILABLE FOR OPPORTUNITIES
          </div>

          <p className="hero-kicker">HELLO, WORLD. I'M</p>
          <h1>
            Vivek
            <span className="hero-name-accent">Panchal<span className="cursor">_</span></span>
          </h1>
          <div className="role-line">
            <span className="role-symbol">&gt;</span>
            Java Backend Developer
          </div>
          <p className="hero-description">
            I build robust backend systems and thoughtful digital experiences.
            Focused on clean code, scalable APIs, and continuous learning.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowUpRight size={17} />
            </a>
            <a className="button button-outline" href="#contact">
              Get in touch
            </a>
          </div>

          <div className="social-links">
            <a href={portfolio.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href={portfolio.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <span className="social-divider" />
            <span className="location-text">BENGALURU, INDIA</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Decorative developer graphic">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-card">
            <div className="visual-card-top">
              <span>PROFILE.SYS</span>
              <span className="live-indicator">● ONLINE</span>
            </div>
            <div className="avatar-frame">
              <img src="/profile-placeholder.svg" alt="Abstract profile placeholder" />
              <span className="avatar-corner corner-tl" />
              <span className="avatar-corner corner-br" />
            </div>
            <div className="visual-card-bottom">
              <span className="visual-initials">VP</span>
              <div>
                <strong>BUILD. LEARN. REPEAT.</strong>
                <small>DEVELOPER // 2026</small>
              </div>
            </div>
          </div>
          <div className="floating-code code-top">
            <span>01</span> const passion = "code";
          </div>
          <div className="floating-code code-bottom">
            <span>02</span> system.status = "building";
          </div>
          <div className="visual-cross cross-one">+</div>
          <div className="visual-cross cross-two">+</div>
        </div>
        
      </div>

      

      <a className="scroll-cue" href="#about">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={15} />
      </a>
    </section>
  );
}