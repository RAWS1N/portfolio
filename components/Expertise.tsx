"use client";

import { motion } from "framer-motion";
import { expertise } from "@/lib/data";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

function track(e: React.PointerEvent<HTMLDivElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export default function Expertise() {
  return (
    <section id="expertise">
      <div className="container">
        <SectionHeading
          eyebrow="What I do"
          title={
            <>
              From code to <span className="gradient-text">cloud</span>, end to end.
            </>
          }
          sub="I own the full lifecycle: architecture, development, review, deployment, security and keeping production healthy."
        />
        <div className="cards">
          {expertise.map((e, i) => (
            <motion.div
              key={e.title}
              className="card"
              onPointerMove={track}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
            >
              <motion.div
                className="card-icon"
                whileHover={{ rotate: [0, -12, 12, 0], scale: 1.1 }}
                transition={{ duration: 0.5 }}
              >
                <Icon name={e.icon} size={22} />
              </motion.div>
              <h3>{e.title}</h3>
              <p>{e.description}</p>
              <div className="tags">
                {e.points.map((p) => (
                  <span key={p} className="tag">
                    {p}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
