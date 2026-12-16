"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CircleCheck, House, Landmark, Truck } from "lucide-react";
import { projects } from "@/lib/data";

const icons = { House, Landmark, Truck };
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="Projects"
          title={
            <>
              Things I&apos;ve <span className="gradient-text">built</span>.
            </>
          }
          sub="Products I've built and shipped, solo and with teams."
        />
        <div className="project-list">
        {projects.map((p) => {
          const ProjectIcon = icons[p.icon];
          const link = p.url ? { href: p.url, target: "_blank", rel: "noopener noreferrer" } : {};
          return (
          <motion.a
            key={p.name}
            {...link}
            className={`card project ${p.url ? "" : "no-link"}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
          >
            <div className="project-info">
              <div className="project-head">
                <div className="card-icon">
                  <ProjectIcon size={22} />
                </div>
                <div>
                  <h3>{p.name}</h3>
                  {p.url && (
                    <span className="project-url mono">{p.url.replace(/^https?:\/\//, "")}</span>
                  )}
                </div>
                {p.url && (
                  <span className="project-arrow">
                    <ArrowUpRight size={22} />
                  </span>
                )}
              </div>
              <span className="project-role">{p.role}</span>
              <p className="project-tagline">{p.tagline}</p>
              <p>{p.description}</p>
              {p.stack.length > 0 && (
                <div className="tags">
                  {p.stack.map((s) => (
                    <span key={s} className="tag">
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <ul className="project-features">
              {p.features.map((f, i) => (
                <motion.li
                  key={f}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <CircleCheck size={18} /> {f}
                </motion.li>
              ))}
            </ul>
          </motion.a>
          );
        })}
        </div>
      </div>
    </section>
  );
}
