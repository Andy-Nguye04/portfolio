"use client";

import { useState } from "react";
import { playlists } from "@/data/content";

export default function Radio() {
  const [active, setActive] = useState(playlists[0].id);
  const current = playlists.find((p) => p.id === active) ?? playlists[0];

  return (
    <div className="radio">
      <div className="stations" role="group" aria-label="Playlists">
        {playlists.map((p) => (
          <button key={p.id} type="button" className="station" aria-pressed={p.id === active} onClick={() => setActive(p.id)}>
            <span className="record" aria-hidden="true" />
            {p.name}
          </button>
        ))}
      </div>
      <div className="player">
        <iframe
          key={current.id}
          title={`${current.name} playlist`}
          src={`https://open.spotify.com/embed/playlist/${current.id}?utm_source=generator&theme=0`}
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        />
      </div>
    </div>
  );
}
