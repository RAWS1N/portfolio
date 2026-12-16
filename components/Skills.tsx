"use client";

import { motion } from "framer-motion";
import { marquee, skillGroups } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  const items = [...marquee, ...marquee];

  return (
    <section id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="Toolbox"
          title={
            <>
              Skills &amp; <span className="gradient-text">stack</span>.
            </>
          }
        />
      </div>
      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {items.map((m, i) => (
            <span key={i} className="marquee-item">
              {m}
            </span>
          ))}
        </div>
      </div>
      <div className="container skill-groups">
        {skillGroups.map((g, gi) => (
          <motion.div
            key={g.title}
            className="card skill-group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: (gi % 3) * 0.1 }}
          >
            <h4>{g.title}</h4>
            <div>
              {g.skills.map((s, si) => (
                <motion.span
                  key={s}
                  className="skill-chip"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + si * 0.05 }}
                  whileHover={{
                    y: -3,
                    borderColor: "rgba(56,189,248,0.6)",
                    color: "#38bdf8",
                  }}
                >
                  {s}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
