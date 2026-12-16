"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

function useTypewriter(words: string[], typeMs = 70, holdMs = 1600) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), holdMs);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => i + 1);
    } else {
      timeout = setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? typeMs / 2 : typeMs
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, typeMs, holdMs]);

  return text;
}

type Line = { kind: "cmd" | "ok" | "info" | "final"; text: string };

const script: Line[] = [
  { kind: "cmd", text: "git push origin release/v2.4.1" },
  { kind: "ok", text: "✓ PR #128 reviewed & approved" },
  { kind: "cmd", text: "docker build -t api:v2.4.1 ." },
  { kind: "info", text: "  [+] Building 38.2s (14/14) FINISHED" },
  { kind: "cmd", text: "docker push registry.azurecr.io/api:v2.4.1" },
  { kind: "ok", text: "✓ Pushed to Azure Container Registry" },
  { kind: "cmd", text: "az containerapp update -n api --image api:v2.4.1" },
  { kind: "info", text: "  ↻ New revision rolling out · 3/3 replicas…" },
  { kind: "ok", text: "✓ Health checks passed · 0 downtime" },
  { kind: "ok", text: "✓ Frontend live on Vercel · Cloudflare TLS ✓" },
  { kind: "final", text: "→ Production stable. Ship it. 🚀" },
];

function Terminal() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const done = count >= script.length;
    const next = script[count];
    const delay = done ? 4000 : next?.kind === "cmd" ? 900 : 450;
    const t = setTimeout(() => setCount((c) => (done ? 0 : c + 1)), delay);
    return () => clearTimeout(t);
  }, [count]);

  return (
    <div className="terminal">
      <div className="terminal-bar">
        <i style={{ background: "#ff5f57" }} />
        <i style={{ background: "#febc2e" }} />
        <i style={{ background: "#28c840" }} />
        <span className="t-title">dharmi@prod-azure: ~/deploy</span>
      </div>
      <div className="terminal-body">
        <AnimatePresence mode="popLayout">
          {script.slice(0, count).map((line, i) => (
            <motion.div
              key={`${i}-${line.text}`}
              className={`t-line t-${line.kind}`}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {line.kind === "cmd" ? (
                <>
                  <span className="prompt">$ </span>
                  {line.text}
                </>
              ) : (
                line.text
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        {count < script.length && (
          <div className="t-line">
            <span className="prompt" style={{ color: "var(--accent-2)" }}>$ </span>
            <span className="caret" />
          </div>
        )}
      </div>
    </div>
  );
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  const typed = useTypewriter(profile.roles);

  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <motion.div variants={container} initial="hidden" animate="show">
          {profile.available && (
            <motion.div variants={item} className="status">
              <span className="pulse-dot" /> Open to new opportunities
            </motion.div>
          )}
          <motion.h1 variants={item}>
            Hi, I&apos;m <span className="gradient-text">{profile.firstName}</span>.
            <br />I ship &amp; stabilize production.
          </motion.h1>
          <motion.div variants={item} className="typed">
            &gt; {typed}
            <span className="caret" />
          </motion.div>
          <motion.p variants={item} className="hero-tagline">
            {profile.tagline}
          </motion.p>
          <motion.div variants={item} className="hero-cta">
            <a href="#contact" className="btn btn-primary">
              Get in touch <ArrowRight size={18} />
            </a>
            <a href={profile.resume} download className="btn">
              <Download size={18} /> Download resume
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn icon-btn" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn icon-btn" aria-label="GitHub">
              <GithubIcon />
            </a>
          </motion.div>
          <motion.div variants={item} className="hero-meta">
            <span>
              <MapPin size={16} /> {profile.location}
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 12 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ perspective: 1000 }}
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Terminal />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
