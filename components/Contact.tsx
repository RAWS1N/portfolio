"use client";

import { motion } from "framer-motion";
import { Check, Copy, Download, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { useState } from "react";
import { profile } from "@/lib/data";
import Reveal from "./Reveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <>
      <section id="contact">
        <div className="container">
          <Reveal>
            <div className="contact-card">
              <p className="eyebrow" style={{ justifyContent: "center" }}>
                Contact
              </p>
              <h2 className="section-title">
                Let&apos;s build something <span className="gradient-text">stable</span>.
              </h2>
              <p className="section-sub">
                Looking for someone who can design it, build it, deploy it and keep it running? I&apos;d love
                to hear about your team and product.
              </p>
              <div className="contact-row">
                <motion.a
                  href={`mailto:${profile.email}`}
                  className="btn btn-primary"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Mail size={18} /> Email me
                </motion.a>
                <motion.button className="btn" onClick={copy} whileTap={{ scale: 0.95 }}>
                  {copied ? <Check size={18} color="#34d399" /> : <Copy size={18} />}
                  {copied ? "Copied!" : profile.email}
                </motion.button>
                <motion.a href={profile.resume} download className="btn" whileTap={{ scale: 0.97 }}>
                  <Download size={18} /> Resume
                </motion.a>
              </div>
              <div className="contact-row" style={{ marginTop: 14 }}>
                <motion.a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn" whileHover={{ y: -3 }}>
                  <LinkedinIcon /> LinkedIn
                </motion.a>
                <motion.a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn" whileHover={{ y: -3 }}>
                  <GithubIcon /> GitHub
                </motion.a>
              </div>
              <p className="hero-meta" style={{ justifyContent: "center" }}>
                <span>
                  <MapPin size={16} /> {profile.location}
                </span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>
      <footer className="footer">
        © {new Date().getFullYear()} {profile.name} · Built with Next.js &amp; Framer Motion
      </footer>
    </>
  );
}
