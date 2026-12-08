import Image from "next/image";
import CafeScene from "@/components/CafeScene";
import Radio from "@/components/Radio";
import { nowBrewing, photos, profile, projects, roles, skills } from "@/data/content";

function initials(name: string) {
  return name
    .replace(/\(.*\)/, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="topbar">
        <div className="wrap">
          <a className="brand" href="#top">Andy&apos;s</a>
          <nav className="menu" aria-label="Sections">
            <a className="opt" href="#brewing">Now brewing</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a className="opt" href="#about">About</a>
            <a className="cta" href="#contact">Say hi</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <div className="wrap" id="top">
          <section className="hero" aria-label="Intro">
            <div>
              <p className="eyebrow">Andy&apos;s · open daily</p>
              <h1>{profile.name}</h1>
              <p className="sub">{profile.tagline}</p>
            </div>
            <Image className="hero-photo" src={profile.headshot} alt="Andy Nguyen" width={96} height={96} priority />
          </section>

          <CafeScene />
          <ul className="scene-menu" aria-label="Menu">
            {[
              ["#brewing", "Now brewing"],
              ["#projects", "Projects"],
              ["#experience", "Experience"],
              ["#about", "About"],
              ["#photos", "Photos"],
              ["#music", "Music"],
              ["#contact", "Say hi"],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>

          {/* Now brewing */}
          <section id="brewing" className="section">
            <div className="board">
              <p className="eyebrow">Now brewing</p>
              <h2>{nowBrewing.title}</h2>
              {nowBrewing.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <div className="stats">
                {nowBrewing.stats.map((s) => (
                  <div className="stat" key={s.label}>
                    <b>{s.value}</b>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
              <p className="looking">
                <strong>I&apos;d love to meet:</strong> {nowBrewing.lookingFor}
              </p>
            </div>
          </section>

          {/* Projects */}
          <section id="projects" className="section">
            <div className="section-head">
              <p className="eyebrow">House blend</p>
              <h2>Projects</h2>
              <p>Things I&apos;ve built, from a pop-up cafe to AI products.</p>
            </div>
            <div className="grid">
              {projects.map((p) => (
                <article className="card" key={p.name}>
                  <div className="thumb">
                    <Image src={p.image} alt="" fill sizes="(max-width: 720px) 100vw, 400px" />
                  </div>
                  <div className="body">
                    <p className="eyebrow">
                      {p.kind} · {p.year}
                    </p>
                    <h3>{p.name}</h3>
                    <p>{p.blurb}</p>
                    <div className="chips">
                      {p.tags.map((t) => (
                        <span className="chip" key={t}>{t}</span>
                      ))}
                    </div>
                    {p.links.length > 0 && (
                      <div className="links">
                        {p.links.map((l, i) => (
                          <a key={l.href} className={i === 0 ? "btn" : "btn ghost"} href={l.href} target="_blank" rel="noreferrer">
                            {l.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section id="experience" className="section">
            <div className="section-head">
              <p className="eyebrow">Dark roast</p>
              <h2>Experience</h2>
            </div>
            <div className="roles">
              {roles.map((r) => (
                <article className="role" key={r.org}>
                  {r.logo ? (
                    <Image className="logo" src={r.logo} alt="" width={56} height={56} />
                  ) : (
                    <span className="logo mono-mark" aria-hidden="true">{initials(r.org)}</span>
                  )}
                  <div>
                    <h3>{r.org}</h3>
                    <p className="title">{r.title}</p>
                    <ul>
                      {r.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                  <span className="dates">{r.dates}</span>
                </article>
              ))}
            </div>
          </section>

          {/* About + skills */}
          <section id="about" className="section">
            <div className="section-head">
              <p className="eyebrow">Single origin</p>
              <h2>About me</h2>
            </div>
            <div className="about">
              <div>
                <p>
                  Hi, I&apos;m Andy. I graduated from UC San Diego in 2026 with a B.S. in Cognitive Science (Machine
                  Learning) and a minor in Business Analytics, and I&apos;m based in {profile.location}.
                </p>
                <p>
                  I love data and building products that genuinely help people. These days I build AI agents and
                  automation at RPA and run noj cafe with my small team.
                </p>
                <p>
                  Off the clock: music festivals and concerts (I&apos;m learning to DJ), basketball, baking, matcha, and
                  picking up a camera.
                </p>
              </div>
              <div id="skills" className="skillset" aria-label="Skills">
                {skills.map((g) => (
                  <div key={g.group}>
                    <p className="eyebrow" style={{ marginBottom: 8 }}>{g.group}</p>
                    <div className="chips">
                      {g.items.map((s) => (
                        <span className="chip" key={s}>{s}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Photo wall */}
          <section id="photos" className="section">
            <div className="section-head">
              <p className="eyebrow">Photo &amp; video wall</p>
              <h2>Through my lens</h2>
              <p>Concerts, cafe days and whatever catches my eye.</p>
            </div>
            <div className="photos">
              {photos.length > 0
                ? photos.map((ph) => (
                    <figure className="polaroid" key={ph.src}>
                      <Image src={ph.src} alt={ph.alt} width={400} height={500} />
                      {ph.caption && <figcaption>{ph.caption}</figcaption>}
                    </figure>
                  ))
                : [0, 1, 2, 3].map((i) => (
                    <figure className="polaroid" key={i}>
                      <div className="dev">Developing…</div>
                      <figcaption>Coming soon</figcaption>
                    </figure>
                  ))}
            </div>
          </section>

          {/* Music */}
          <section id="music" className="section">
            <div className="section-head">
              <p className="eyebrow">On the speakers</p>
              <h2>What&apos;s playing at the counter</h2>
            </div>
            <div className="board">
              <Radio />
            </div>
          </section>

          {/* Contact */}
          <section id="contact" className="section">
            <div className="board contact">
              <p className="eyebrow">Matcha station</p>
              <h2>Let&apos;s grab a matcha</h2>
              <p>Building something, hiring, or just want to talk product and drinks? My inbox is open.</p>
              <p>
                <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
              </p>
              <div className="row">
                <a className="btn matcha" href={`mailto:${profile.email}`}>Email me</a>
                <a className="btn light" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a className="btn light" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
                <a className="btn light" href={profile.resume} target="_blank" rel="noreferrer">Resume</a>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer>
        <div className="wrap">Andy&apos;s · est. San Diego · Made with matcha</div>
      </footer>
    </>
  );
}
