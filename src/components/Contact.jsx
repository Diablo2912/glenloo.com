import { Mail, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./Contact.css";

const EMAIL = "glenloo2007@gmail.com";

export default function Contact() {
  return (
    <section id="contact" className="ct">
      <div className="ct-container">
        <h2 className="ct-heading">Contact</h2>
        <p className="ct-eyebrow">Feel free to contact me!</p>
        <p className="ct-sub">
          I'm always open to discussing new projects, opportunities, or collaborations. Feel free to reach out!
        </p> 

        <a href={`mailto:${EMAIL}`} className="ct-cta">
          {EMAIL}
          <ArrowUpRight size={16} />
        </a>
        
        
        <div className="ct-socials">
          <a
            href="https://github.com/Diablo2912"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="ct-social-link"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://linkedin.com/in/glen-loo"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="ct-social-link"
          >
            <FaLinkedin size={20} />
          </a>
          <a
            href={`mailto:${EMAIL}`}
            target="_blank"
            aria-label="Email"
            className="ct-social-link"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}