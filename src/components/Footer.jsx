import React from "react";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} VIVEK PANCHAL</span>
        <span>DESIGNED & BUILT WITH <span className="accent">{"</>"}</span></span>
        <a href="#home" aria-label="Back to top">BACK TO TOP <ArrowUp size={14} /></a>
      </div>
    </footer>
  );
}