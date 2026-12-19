"use client";

import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { modals, navItems, sections, type CheckPage, type CheckSection } from "@/data/checks";
import { profile } from "@/data/content";

const paths: Record<string, string> = {
  resume: "M7 3h7l5 5v13H7z M14 3v5h5 M10 13h6 M10 17h6",
  cafe: "M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z M16 10h2a2.5 2.5 0 0 1 0 5h-2 M8 3v3 M12 3v3",
  store: "M4 10v10h16V10 M3 6l2-3h14l2 3v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z M10 20v-5h4v5",
  mail: "M3 6h18v12H3z M3 7l9 6 9-6",
  spark: "M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z",
  left: "M15 5l-7 7 7 7",
  book: "M3 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H3z M21 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z",
  close: "M6 6l12 12 M18 6L6 18",
};

function Icon({ name }: { name: string }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

function Links({ links }: { links?: CheckPage["links"] }) {
  if (!links?.length) return null;
  return (
    <div className="kc-links">
      {links.map((l) => (
        <a key={l.href + l.label} className="glass-pill link-pill" href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
          {l.label}
        </a>
      ))}
    </div>
  );
}

type View = { key: string; page: number };
type Leaf = View & { dir: "up" | "down"; id: number };

const find = (k: string) => sections.find((s) => s.key === k) ?? sections[0];

// One kitchen-check sheet. The pad stacks these; the top one flips like paper.
function Sheet({ section, page, className = "" }: { section: CheckSection; page: number; className?: string }) {
  const total = section.pages.length;
  const current = section.pages[Math.min(page, total - 1)];
  return (
    <article className={`kitchen-check ${className}`}>
      <header className="kc-head">
        <div className="row-between">
          <h2 className="kc-title">KITCHEN CHECK</h2>
          <span className="red-no">110701</span>
        </div>
        <div className="meta-grid blue">
          {[
            ["Order", section.orderCode],
            ["Prep", "HOT"],
            ["Copy", "ANDY"],
            ["Page", `${Math.min(page, total - 1) + 1}/${total}`],
          ].map(([k, v]) => (
            <div key={k}>
              <span className="meta-k">{k}</span>
              <span className={k === "Page" ? "meta-v blue-ink" : "meta-v"}>{v}</span>
            </div>
          ))}
        </div>
      </header>

      <div className="kc-body">
        <div className="row-between kc-heading">
          <h3>{current.heading}</h3>
          <span className="glass-pill kc-tag">{current.tag}</span>
        </div>
        {current.subheading && <p className="kc-sub">{current.subheading}</p>}
        <div>
          {current.lines.map((l) => (
            <p className="kc-line" key={l}>
              {l}
            </p>
          ))}
          {current.rows?.map((r) => (
            <div className="kc-row" key={r.label}>
              <span className="kc-row-label">{r.label}</span>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
        <Links links={current.links} />
      </div>

      <footer className="kc-foot">
        <span className="meta-k">Kitchen Copy • Andy Nguyen</span>
        <span className="red-no">110701</span>
      </footer>
      <span className="corner" aria-hidden="true" />
    </article>
  );
}

export default function DinerChecks() {
  const [view, setView] = useState<View>({ key: "about", page: 0 });
  const [leaf, setLeaf] = useState<Leaf | null>(null);
  const [modalKey, setModalKey] = useState<string | null>(null);
  const [today, setToday] = useState("TODAY");
  const dialog = useRef<HTMLDialogElement>(null);
  const kitchen = useRef<HTMLDivElement>(null);
  // Where the pad ends up once the current flip lands.
  const target = useRef<View>(view);

  // noj colors are the default; ?theme=classic previews the earlier green and slate colors
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("theme");
    if (t === "classic") document.documentElement.dataset.theme = "classic";
  }, []);

  // Liquid glass: the specular highlight follows the pointer across glass panels
  const shine = (e: RPointerEvent) => {
    const g = (e.target as HTMLElement).closest<HTMLElement>(".lg-glass");
    if (!g) return;
    const r = g.getBoundingClientRect();
    g.style.setProperty("--mx", `${e.clientX - r.left}px`);
    g.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  useEffect(() => {
    const d = new Date();
    setToday(`${d.getMonth() + 1}/${d.getDate()}`);
  }, []);

  // While the selected tab or page badge should already show the new choice, the sheet
  // underneath may still be the old one until a backward flip lands.
  const shown = target.current;
  const section = find(shown.key);
  const total = section.pages.length;

  const go = (next: View, dir: "up" | "down") => {
    const from = target.current;
    target.current = next;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setLeaf(null);
      setView(next);
      return;
    }
    const id = Date.now();
    if (dir === "up") {
      // The old sheet lifts off the pad and flips over the top; the new one is underneath.
      setView(next);
      setLeaf({ ...from, dir, id });
    } else {
      // The new sheet flips back down from over the top and lands on the old one.
      setView(from);
      setLeaf({ ...next, dir, id });
    }
  };
  const landed = () => {
    setView(target.current);
    setLeaf(null);
  };

  const choose = (k: string) => {
    if (k !== target.current.key) go({ key: k, page: 0 }, "up");
    // On one-column screens the check sits below the menu: bring it into view.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      kitchen.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  };
  const turn = (dir: number) => {
    const p = (target.current.page + dir + total) % total;
    go({ key: target.current.key, page: p }, dir > 0 ? "up" : "down");
  };

  const open = (k: string) => {
    setModalKey(k);
    const d = dialog.current;
    if (!d) return;
    // The popup starts below the screen, so opening it must not scroll the page to reach it.
    const { scrollX: x, scrollY: y } = window;
    d.showModal();
    window.scrollTo(x, y);
  };
  // Popups float up from the bottom of the screen and sink back down when closed.
  const close = () => {
    const d = dialog.current;
    if (!d?.open || d.classList.contains("closing")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return d.close();
    d.classList.add("closing");
    window.setTimeout(() => {
      d.classList.remove("closing");
      d.close();
    }, 320);
  };
  const modal = modalKey ? modals[modalKey] : null;

  return (
    <div className="stage" onPointerMove={shine}>
      <div className="orbs" aria-hidden="true">
        <span className="orb a" />
        <span className="orb b" />
        <span className="orb c" />
        <span className="orb d" />
        <span className="orb e" />
        <span className="orb f" />
      </div>

      <header className="topnav">
        <button type="button" className="logo-btn float-slow" aria-label="noj cafe" onClick={() => choose("noj-cafe")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logos/noj-doodle.svg" alt="" width={120} height={99} />
        </button>
        <nav aria-label="Primary sections" className="glass-surface lg-glass navbar">
          {navItems.map(([k, label], i) => (
            <span key={k} className="nav-item">
              {i > 0 && <span className="sep" aria-hidden="true">|</span>}
              <button type="button" className="nav-btn" onClick={() => open(k)}>
                {label}
              </button>
            </span>
          ))}
          <button type="button" className="btn-primary" onClick={() => open("say-hi")}>
            SAY HI
          </button>
        </nav>
      </header>

      <main className="workspace">
        <section aria-label="Guest check menu" className="guest-col">
          <div className="guest-check lg-glass">
            <div className="gc-head">
              <div className="row-between">
                <h2 className="gc-title">GUEST CHECK</h2>
                <span className="red-no">082205</span>
              </div>
              <div className="meta-grid green">
                {[
                  ["Date", today],
                  ["Table", "BAR 1"],
                  ["Guests", "YOU"],
                  ["Server", "ANDY"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <span className="meta-k">{k}</span>
                    <span className="meta-v">{v}</span>
                  </div>
                ))}
              </div>
              <div className="course-strip">APPT • SOUP/SAL • ENTREE • VEG • DESSERT • BEV</div>
            </div>

            <div role="tablist" aria-label="Portfolio sections" className="gc-lines">
              {sections.map((s, i) => {
                const active = s.key === shown.key;
                return (
                  <div className="gc-line" key={s.key}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-controls="kitchen-check"
                      className={active ? "glass-pill-active gc-btn" : "glass-pill gc-btn"}
                      onClick={() => choose(s.key)}
                    >
                      <span>{s.label}</span>
                      {s.icon ? <Icon name={s.icon} /> : <span className="pgs">{s.pages.length} pgs</span>}
                    </button>
                    <span className="gc-col">{s.col}</span>
                    <span className="gc-no">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                );
              })}
            </div>

            <div className="gc-foot">
              <div className="total">
                <span className="meta-k">Tax: 0%</span>
                <span className="total-v">Total: 100% Crafted</span>
              </div>
              <div className="receipt">
                <span className="meta-k">Guest Receipt • Thank You!</span>
                <span className="red-no">082205</span>
              </div>
            </div>

            <div className="click-any" aria-hidden="true">
              <span className="glass-pill">CLICK ANY!</span>
              <svg width="210" height="52" viewBox="0 0 210 52" fill="none">
                <path d="M192 6C150 38 78 44 10 22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 4" />
                <path d="M18 15L8 21L14 31" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </section>

        <section aria-label="Welcome and kitchen check" className="kitchen-col">
          <div className="glass-surface lg-glass welcome float-slow">
            <h1>WELCOME TO ANDY&apos;S CAFE PORTFOLIO</h1>
            <p>
              {profile.name.toUpperCase()} | {profile.location.toUpperCase()} | PRODUCT, DATA &amp; AI AUTOMATION
            </p>
          </div>

          <div className="pad" ref={kitchen}>
            <div className="pad-curl" aria-hidden="true" />
            <div className="sheet-stack" id="kitchen-check" role="tabpanel" aria-live="polite">
              <Sheet section={find(view.key)} page={view.page} className={leaf ? "lg-glass under" : "lg-glass"} />
              {leaf && (
                <div key={leaf.id} className={`leaf-wrap ${leaf.dir}`} aria-hidden="true" onAnimationEnd={(e) => e.target === e.currentTarget && landed()}>
                  <div className={`leaf ${leaf.dir}`}>
                    <Sheet section={find(leaf.key)} page={leaf.page} className="face front" />
                    <div className="face back" />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flip-row">
            <span className="flip-note">{total > 1 ? section.footerNote : "Kitchen Copy • Single Page"}</span>
            {total > 1 && (
              <div className="flip-btns">
                <button type="button" className="glass-pill round" aria-label="Previous check page" onClick={() => turn(-1)}>
                  <Icon name="left" />
                </button>
                <button type="button" className="glass-pill flip-next" onClick={() => turn(1)}>
                  <span>
                    Flip {shown.page + 1}/{total}
                  </span>
                  <Icon name="book" />
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <dialog
        ref={dialog}
        className="glass-modal"
        aria-labelledby="modal-title"
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
      >
        {modal && (
          <>
            <header className="modal-head">
              <div>
                <h2 id="modal-title">{modal.title}</h2>
                <p>{modal.desc}</p>
              </div>
              <button type="button" className="glass-pill round lg" aria-label="Close" onClick={close}>
                <Icon name="close" />
              </button>
            </header>
            <div className="modal-body">
              {modal.cards.map((c) => (
                <article className="glass-surface modal-card" key={c.title}>
                  <span className="badge">{c.badge}</span>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                  <Links links={c.links} />
                </article>
              ))}
            </div>
            <footer className="modal-foot">
              <button type="button" className="btn-primary" onClick={close}>
                Back to Counter
              </button>
            </footer>
          </>
        )}
      </dialog>
    </div>
  );
}
