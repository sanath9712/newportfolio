"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { projects } from "@/app/data";
import BurstChart from "./BurstChart";
import TripMap from "./TripMap";

type Project = (typeof projects)[number];

function Picture({ project }: { project: Project }) {
  if (project.art === "burst") return <div className="art"><BurstChart /></div>;
  if (project.art === "trip") return <div className="art full"><TripMap /></div>;
  const { small, ...image } = project.image!;
  return (
    <div className={small ? "art window" : "art full"}>
      <Image {...image} unoptimized={small} sizes="(max-width: 860px) 90vw, 620px" />
    </div>
  );
}

/* Cards that stack on top of each other as you scroll. */
function Card({ project, i }: { project: Project; i: number }) {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  // Progress runs while the next card slides over this one.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, i < projects.length - 1 ? 0.93 : 1]);
  return (
    <motion.article
      ref={ref}
      className="card"
      style={{ "--i": i, scale: still ? 1 : scale } as React.ComponentProps<typeof motion.article>["style"]}
    >
      <div className="words">
        <h3><a href={project.href}>{project.title}</a></h3>
        <p>{project.body}</p>
        <p className="with">{project.tech}</p>
      </div>
      <Picture project={project} />
    </motion.article>
  );
}

export default function ProjectStack() {
  return (
    <div className="stack">
      {projects.map((project, i) => (
        <Card key={project.title} project={project} i={i} />
      ))}
    </div>
  );
}
