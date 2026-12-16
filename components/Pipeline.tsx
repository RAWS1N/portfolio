"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { Lock, Rocket, Server } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { pipeline } from "@/lib/data";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

const logs = [
  "feat/payments → commit a91f3c2 pushed",
  "PR #128: 2 approvals · checks green · merged to main",
  "docker build → api:v2.4.1 (142MB) built",
  "image scanned · secrets loaded from vault · SSH keys only",
  "new revision on Azure Container Apps → 3/3 replicas healthy",
  "uptime 99.9% · p95 latency 180ms · no errors",
];

const points = [
  {
    icon: Server,
    title: "AWS → Azure migration",
    text: "Moved the website, dashboard and other projects off AWS VMs: backends to Azure Container Apps, frontends to Vercel, all behind Cloudflare.",
  },
  {
    icon: Lock,
    title: "Secured by default",
    text: "Hardened Ubuntu servers, locked-down ports, TLS everywhere and least-privilege access.",
  },
  {
    icon: Rocket,
    title: "Stable releases",
    text: "Reviewed code, health-checked rollouts and a rollback plan for every release.",
  },
];

export default function Pipeline() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-100px" });
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => setStep((s) => (s + 1) % (pipeline.length + 1)), 1300);
    return () => clearInterval(t);
  }, [inView]);

  const current = Math.min(step, pipeline.length - 1);

  return (
    <section id="devops">
      <div className="container">
        <SectionHeading
          eyebrow="DevOps & delivery"
          title={
            <>
              How I take code to <span className="gradient-text">production</span>.
            </>
          }
          sub="Every release goes through the same pipeline: reviewed, containerized, secured, deployed to the cloud and watched until it's stable."
        />
        <motion.div
          ref={ref}
          className="pipeline-wrap"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="pipeline">
            <div className="pipe-track">
              <motion.div
                className="pipe-fill"
                animate={{ scaleX: Math.min(step, pipeline.length - 1) / (pipeline.length - 1) }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
            </div>
            {pipeline.map((s, i) => {
              const state =
                step >= pipeline.length || i < step ? "done" : i === step ? "current" : "";
              return (
                <div key={s.label} className={`pipe-stage ${state}`}>
                  <motion.div
                    className="pipe-node"
                    animate={state === "current" ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon name={s.icon} size={26} />
                  </motion.div>
                  <div className="pipe-label">{s.label}</div>
                  <div className="pipe-detail">{s.detail}</div>
                </div>
              );
            })}
          </div>

          <div className="pipe-log">
            <span style={{ color: "var(--accent-2)" }}>[{pipeline[current].label.toLowerCase()}]</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={current}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {logs[current]}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="pipe-points">
            {points.map((p, i) => (
              <motion.div
                key={p.title}
                className="pipe-point"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.12 }}
              >
                <p.icon size={20} />
                <div>
                  <strong>{p.title}</strong>
                  {p.text}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
