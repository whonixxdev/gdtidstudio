"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Poppins } from "next/font/google";
import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import { clsx } from "clsx";
import { projects } from "../CardItems/experienceData";
import ProjectCard from "../CardItems/ExperienceCard";


const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600"] });

const GAP = 12;
const SPEED = 45;

const wrap = (min: number, max: number, value: number) => {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
};

type SlideProps = {
  offset: MotionValue<number>;
  index: number;
  step: number;
  width: number;
  onKeyboardFocus: () => void;
  children: ReactNode;
};

function Slide({ offset, index, step, width, onKeyboardFocus, children }: SlideProps) {
  const x = useTransform(offset, (value) =>
    step ? wrap(-step, step * (projects.length - 1), index * step + value) : 0,
  );

  return (
    <motion.div
      style={{ x, width }}
      onFocus={(event) => {
        if (event.target.matches(":focus-visible")) onKeyboardFocus();
      }}
      className="[grid-area:1/1]"
    >
      <motion.div
        initial={{ opacity: 0, y: 48 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function CarouselCards() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [viewportWidth, setViewportWidth] = useState(0);
  const offset = useMotionValue(0);
  const inView = useInView(viewportRef);
  const reducedMotion = useReducedMotion();
  const hovered = useRef(false);
  const focused = useRef(false);
  const dragging = useRef(false);
  const dragDistance = useRef(0);
  const momentum = useRef(0);
  const direction = useRef(-1);

  useEffect(() => {
    const element = viewportRef.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setViewportWidth(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const width = Math.max(viewportWidth < 768 ? 240 : 260, viewportWidth / (projects.length - 1) - GAP);
  const step = viewportWidth ? width + GAP : 0;

  useAnimationFrame((_, delta) => {
    if (!inView || dragging.current || focused.current) return;
    const seconds = Math.min(delta, 50) / 1000;
    const drift = reducedMotion || hovered.current ? 0 : SPEED * direction.current;
    momentum.current *= Math.exp(-seconds * 4);
    const movement = (drift + momentum.current) * seconds;
    if (movement !== 0) offset.set(offset.get() + movement);
  });

  const reveal = (index: number) => {
    const current = wrap(-step, step * (projects.length - 1), index * step + offset.get());
    animate(offset, offset.get() - current, { duration: 0.5 });
  };

  return (
    <section id="work" className={clsx(poppins.className, "w-full bg-background py-8 text-foreground")}>
      <div className="mx-auto max-w-[1760px] overflow-x-clip px-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-2 flex items-center justify-between gap-3"
        >
          <h2 className="text-lg font-medium tracking-tight md:text-xl">Selected Work</h2>
          <Link href="/Work" className="text-xs font-medium hover:underline">
            Show all
          </Link>
        </motion.div>

      <motion.div
        ref={viewportRef}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") hovered.current = true;
        }}
        onPointerLeave={() => (hovered.current = false)}
        onPointerDownCapture={() => {
          dragDistance.current = 0;
          momentum.current = 0;
          focused.current = false;
        }}
        onFocus={(event) => {
          if (event.target.matches(":focus-visible")) focused.current = true;
        }}
        onBlur={() => (focused.current = false)}
        onPanStart={() => (dragging.current = true)}
        onPan={(_, info) => {
          dragDistance.current += Math.abs(info.delta.x);
          offset.set(offset.get() + info.delta.x);
        }}
        onPanEnd={(_, info) => {
          dragging.current = false;
          momentum.current = info.velocity.x;
          if (info.offset.x !== 0) direction.current = Math.sign(info.offset.x);
        }}
        onClickCapture={(event) => {
          if (dragDistance.current > 6) event.preventDefault();
        }}
        onDragStart={(event) => event.preventDefault()}
        style={{ touchAction: "pan-y", opacity: step ? 1 : 0 }}
        className="grid cursor-grab select-none overflow-x-clip py-1 active:cursor-grabbing"
      >
        {projects.map((project, index) => (
          <Slide
            key={project.id}
            offset={offset}
            index={index}
            step={step}
            width={width}
            onKeyboardFocus={() => reveal(index)}
          >
            <ProjectCard project={project} />
          </Slide>
        ))}
      </motion.div>
      </div>
    </section>
  );
}