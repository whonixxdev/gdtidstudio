"use client";

import { useEffect, useRef, useState } from "react";
import { ProjectItem } from "./experienceData";

const VIEW_WIDTH = 1440;
const VIEW_HEIGHT = 1080;

type ProjectCardProps = {
  project: ProjectItem;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const { title, category, description, url } = project;
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const domain = new URL(url).hostname.replace("www.", "");

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / VIEW_WIDTH));
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="group relative flex h-full flex-col">
      <div ref={frameRef} className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-foreground/5 shadow-sm">
        {scale > 0 && (
          <iframe
            src={url}
            title={`Preview of ${title}`}
            loading="lazy"
            tabIndex={-1}
            aria-hidden="true"
            scrolling="no"
            sandbox="allow-scripts allow-same-origin"
            className="pointer-events-none absolute left-0 top-0 origin-top-left border-0 transition-transform duration-300 group-hover:[scale:1.05]"
            style={{ width: VIEW_WIDTH, height: VIEW_HEIGHT, transform: `scale(${scale})` }}
          />
        )}
        <span className="absolute left-2 top-2 rounded-md bg-white/90 px-1.5 py-0.5 text-xs font-medium text-black">
          {category}
        </span>
      </div>

      <div className="flex flex-1 flex-col pt-3">
        <h3 className="text-sm font-medium tracking-tight">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            draggable={false}
            className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-primary"
          >
            {title}
          </a>
        </h3>
        <p className="text-xs tracking-tight text-muted-foreground">{description}</p>
        <p className="mt-auto pt-1 text-xs tracking-tight">{domain}</p>
      </div>
    </article>
  );
}