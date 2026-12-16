"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section id="experience">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title={
            <>
              Where I&apos;ve <span className="gradient-text">shipped</span>.
            </>
          }
          sub="From intern to leading a 10-person engineering team, always close to production."
        />
        <div className="timeline" ref={ref}>
          <div className="timeline-line">
            <motion.div className="timeline-line-fill" style={{ scaleY }} />
          </div>
          {experience.map((job) => (
            <motion.article
              key={job.company}
              className="job card"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.span
                className="job-dot"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
              />
              <div className="job-head">
                <div>
                  <div className="job-role">{job.role}</div>
                  <div className="job-company">
                    {job.company} · <span style={{ color: "var(--muted)" }}>{job.location}</span>
                  </div>
                </div>
                <span className="job-period">{job.period}</span>
              </div>
              <p className="job-summary">{job.summary}</p>
              <ul>
                {job.highlights.map((h, j) => (
                  <motion.li
                    key={h}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 + j * 0.08 }}
                  >
                    {h}
                  </motion.li>
                ))}
              </ul>
              <div className="tags">
                {job.stack.map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
