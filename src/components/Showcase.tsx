"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";
import { contactPath, projects, reel, type Project } from "@/data/catalog";

const clock = (time: number) =>
  `${String(Math.floor(time / 60)).padStart(2, "0")}:${String(Math.floor(time % 60)).padStart(2, "0")}`;

function VideoPreviewModal({
  project,
  start = 0,
  close,
  service,
}: {
  project: Project;
  start?: number;
  close: () => void;
  service?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const modal = ref.current!;
    modal.showModal();
    return () => modal.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={project.name}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="panel overflow-hidden">
        <div className="flex items-center justify-between gap-4 p-4">
          <div>
            <strong>{project.name}</strong>
            {!project.published && (
              <small className="block text-violet-300">Concept sample</small>
            )}
          </div>
          <button
            className="icon-button"
            aria-label="Close video"
            onClick={close}
          >
            <X />
          </button>
        </div>
        <video
          controls
          playsInline
          autoPlay
          className="w-full max-h-[60dvh] bg-black"
          src={`/media/${project.id}.mp4#t=${start}`}
          aria-label={project.description}
        />
        <div className="p-5 flex gap-4 flex-wrap items-center justify-between">
          <p className="max-w-md">{project.description}</p>
          <Link onClick={close} className="btn" href={contactPath(service)}>
            Discuss Your Project <ArrowUpRight />
          </Link>
        </div>
      </div>
    </dialog>
  );
}

export function ReelControl({ children }: { children: React.ReactNode }) {
  const [start, setStart] = useState<number | null>(null);
  return (
    <>
      <button className="watch" onClick={() => setStart(0)}>
        <span className="play">
          <Play fill="currentColor" />
        </span>
        <span>
          Watch Showreel<small>{clock(reel.seconds)}</small>
        </span>
      </button>
      <button
        className="timeline"
        aria-label="Play showreel from timeline"
        onClick={(event) => {
          const rect = event.currentTarget
            .querySelector(".filmstrip")!
            .getBoundingClientRect();
          const seconds =
            ((event.clientX - rect.left) / rect.width) * reel.seconds;
          setStart(
            event.detail
              ? Math.max(0, Math.min(reel.seconds - 1, Math.floor(seconds)))
              : 0,
          );
        }}
      >
        {children}
      </button>
      {start !== null && (
        <VideoPreviewModal
          project={reel}
          start={start}
          close={() => setStart(null)}
        />
      )}
    </>
  );
}

function PortfolioCard({
  project,
  open,
}: {
  project: Project;
  open: () => void;
}) {
  return (
    <button
      className="project text-left"
      onClick={open}
      aria-label={`Play ${project.name}`}
    >
      <Image
        src={`/media/${project.image}.webp`}
        fill
        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 95vw"
        alt={project.description}
      />
      <span className="absolute top-4 left-4 text-xs bg-black/65 rounded-md px-2 py-1">
        {project.published ? project.category : `Sample · ${project.category}`}
      </span>
      <span className="absolute inset-x-5 bottom-5 flex items-center gap-4">
        <span className="play">
          <Play fill="currentColor" />
        </span>
        <strong className="text-lg">{project.name}</strong>
        <small className="ml-auto">{clock(project.seconds)}</small>
      </span>
    </button>
  );
}

export function Portfolio({
  ids,
  service,
  home = false,
}: {
  ids?: string[];
  service?: string;
  home?: boolean;
}) {
  const [category, select] = useState("All");
  const [active, setActive] = useState<Project | null>(null);
  const work = ids
    ? ids.map((id) => projects.find((item) => item.id === id)!)
    : home
      ? projects.slice(0, 6)
      : projects;
  return (
    <>
      {!ids && (
        <div className="filters flex flex-wrap gap-2 mb-8">
          {["All", ...new Set(work.map((item) => item.category))].map(
            (label) => (
              <button
                key={label}
                aria-pressed={category === label}
                onClick={() => select(label)}
              >
                {label}
              </button>
            ),
          )}
        </div>
      )}
      <div className="cards">
        {work
          .filter((item) => category === "All" || category === item.category)
          .map((item) => (
            <PortfolioCard
              key={item.id}
              project={item}
              open={() => setActive(item)}
            />
          ))}
      </div>
      {active && (
        <VideoPreviewModal
          project={active}
          service={service}
          close={() => setActive(null)}
        />
      )}
    </>
  );
}
