import { CircleCheck } from "lucide-react";
import { about } from "@/lib/data";
import Reveal from "./Reveal";

const focus = [
  "AWS → Azure migration",
  "Docker deployments",
  "Server & cloud security",
  "Stable production releases",
  "System & schema design",
  "Query optimization",
  "Code review & Git workflow",
  "Leading & mentoring teams on architecture",
];

export default function About() {
  return (
    <section id="about">
      <div className="container about-grid">
        <Reveal>
          <p className="eyebrow">About me</p>
          <h2 className="section-title">
            Full stack by trade, <span className="gradient-text">ops-minded</span> by habit.
          </h2>
        </Reveal>
        <div className="about-text">
          {about.map((p, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p>{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.3}>
            <ul className="focus-list">
              {focus.map((f) => (
                <li key={f}>
                  <CircleCheck size={18} /> {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
