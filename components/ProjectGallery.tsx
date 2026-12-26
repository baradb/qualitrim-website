"use client";

import { useState } from "react";
import Placeholder from "@/components/Placeholder";
import Reveal from "@/components/Reveal";
import { projects, projectCategories } from "@/lib/site";

export default function ProjectGallery() {
  const [filter, setFilter] = useState<string>("All");
  const shown = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {projectCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            className="filter-btn"
            aria-pressed={filter === cat}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="work-grid">
        {shown.map((p, i) => (
          <Reveal key={p.slug} className="project-card" delay={(i % 3) * 70}>
            <Placeholder label={p.title} ratio={p.ratio} />
            <div className="card-head">
              <h2>{p.title}</h2>
              <span className="dim">{p.category}</span>
            </div>
            <p>{p.summary}</p>
            <p className="dim">{p.location}</p>
          </Reveal>
        ))}
      </div>

      {shown.length === 0 && <p className="empty-note">No projects in this category yet.</p>}
    </>
  );
}
