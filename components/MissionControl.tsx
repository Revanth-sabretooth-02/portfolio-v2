"use client";

import { useEffect, useRef, useState } from "react";

type ModalData = {
  t: string;
  s?: string;
  p?: string;
  l?: string[];
  g?: string[];
};

const METRICS = [
  { to: 40, suf: "+", label: "GCP projects secured" },
  { to: 15, suf: "+", label: "client accounts" },
  { to: 20, suf: "%", label: "monthly spend cut (~)" },
  { to: 100, suf: "%", label: "SLA compliance" },
  { to: 100, suf: "+", label: "incidents resolved per month" },
  { text: "$24–25K", label: "BigQuery savings per year" },
];

const NODES = [
  {
    name: "GCP",
    sub: "Core platform",
    x: 320,
    y: 55,
    bullets: [
      "End-to-end GCP infrastructure for 15+ client accounts and 40+ projects",
      "Monthly zero-downtime OS patching and machine image upgrades",
      "Quarterly infrastructure reviews with clear fixes",
    ],
    blurb:
      "My home turf: I run end-to-end GCP environments for client teams, keeping them patched, tidy and easy to audit.",
    tags: ["Compute", "BigQuery", "IAM", "Patching"],
  },
  {
    name: "Security",
    sub: "Guardrails",
    x: 500,
    y: 102,
    bullets: [
      "VPC Service Controls, firewall rules, KMS and Secret Manager",
      "API key restrictions and rotations to stop credential abuse",
      "Org Policies, spend caps and anomaly alerts across 15+ accounts",
    ],
    blurb:
      "I put guardrails in place before problems happen: locked-down networks, protected secrets and billing limits that stop credential abuse.",
    tags: ["VPC-SC", "KMS", "Secret Manager", "Org Policies"],
  },
  {
    name: "FinOps",
    sub: "Cost control",
    x: 544,
    y: 208,
    bullets: [
      "Moved BigQuery datasets from logical to physical billing, saving about $24K–$25K a year with zero query impact",
      "Cut monthly cloud spend by ~20% by rightsizing idle disks and over-provisioned VMs",
      "Ran monthly Cloud Wellness and FinOps reviews",
    ],
    blurb:
      "I find where cloud money leaks and plug it, without slowing anyone down.",
    tags: ["BigQuery", "Rightsizing", "Billing"],
  },
  {
    name: "Automation",
    sub: "Python and Bash",
    x: 420,
    y: 293,
    bullets: [
      "Scripts for routine operations and VM maintenance",
      "Serverless posture and FinOps pipeline on Cloud Run with BigQuery and Looker Studio",
      "Less manual effort, fewer human errors",
    ],
    blurb:
      "If I do something twice, I script it. Python and Bash handle patching, maintenance and posture checks.",
    tags: ["Python", "Bash", "Cloud Run", "Scheduler"],
  },
  {
    name: "Containers",
    sub: "Docker and Kubernetes",
    x: 220,
    y: 293,
    bullets: [
      "Docker, Kubernetes and GKE for client workloads",
      "Cloud Run and Cloud Scheduler for scheduled jobs",
    ],
    blurb:
      "Containerised workloads on Docker, Kubernetes and GKE, with scheduled jobs on Cloud Run.",
    tags: ["Docker", "Kubernetes", "GKE"],
  },
  {
    name: "Monitoring",
    sub: "Observability",
    x: 96,
    y: 208,
    bullets: [
      "Grafana, Datadog and PMM for production health",
      "Triage and resolve 100+ incidents a month by criticality",
      "100% SLA compliance and Performer for Q1 2026",
    ],
    blurb:
      "Dashboards and alerts that catch trouble early, so incidents are resolved within SLA.",
    tags: ["Grafana", "Datadog", "PMM"],
  },
  {
    name: "Multi-cloud",
    sub: "AWS and Azure",
    x: 140,
    y: 102,
    bullets: [
      "Serverless app on AWS Lambda and API Gateway with CloudWatch",
      "AWS Cloud Practitioner certified, working knowledge of Azure",
    ],
    blurb:
      "Hands-on AWS with a serverless project and certification, plus working Azure knowledge.",
    tags: ["AWS Lambda", "API Gateway", "CloudWatch", "Azure"],
  },
];

const CERTS = [
  { name: "Professional Cloud Security Engineer", meta: "Google Cloud · 2026" },
  { name: "Professional Cloud Architect", meta: "Google Cloud · 2025" },
  { name: "Associate Cloud Engineer", meta: "Google Cloud · 2024" },
  { name: "Cloud Digital Leader", meta: "Google Cloud · 2024" },
  {
    name: "Claude Certified Architect – Foundations",
    meta: "Anthropic · 2026",
    star: true,
  },
  { name: "Cloud Practitioner", meta: "AWS · 2024" },
];

const PROJECTS = [
  {
    title: "Serverless Cloud Posture & FinOps Engine",
    when: "May 2026 – Jun 2026",
    desc: "Python pipeline checks cloud setups against the Well-Architected Framework and loads results into BigQuery, with a live Looker Studio dashboard.",
    stack: "Python · BigQuery · Cloud Run · Looker Studio",
  },
  {
    title: "Zero Trust Secure Portfolio Gateway",
    when: "Dec 2025 – Mar 2026",
    desc: "Portfolio with Firebase sign-in, Secret Manager and view-only document policies through Workspace IRM.",
    stack: "Next.js · Firebase · Secret Manager",
  },
  {
    title: "Serverless App on AWS Lambda",
    when: "Jan 2024 – Mar 2024",
    desc: "Event-driven web app with REST APIs behind API Gateway, monitored with CloudWatch.",
    stack: "AWS Lambda · API Gateway · CloudWatch",
  },
];

const STORY_STEPS = [
  {
    year: "2019–2023",
    title: "Engineering foundations",
    body: "B.E. in Computer Science at Rajiv Gandhi Institute of Technology, Bengaluru.",
  },
  {
    year: "2024",
    title: "Cloud career begins",
    body: "Joined Searce and earned Associate Cloud Engineer, Cloud Digital Leader and AWS Cloud Practitioner.",
  },
  {
    year: "2025",
    title: "Going deeper",
    body: "Professional Cloud Architect, plus a Zero Trust portfolio gateway built on Firebase and Secret Manager.",
  },
  {
    year: "2026",
    title: "Security and impact",
    body: "Professional Cloud Security Engineer, Claude Certified Architect, Performer for Q1 2026 and a FinOps assessment engine.",
  },
];

const COMMANDS = [
  { label: "Impact numbers", href: "#top" },
  { label: "Skills map", href: "#map" },
  { label: "Certifications", href: "#certs" },
  { label: "Projects", href: "#projects" },
  { label: "Open a ticket", href: "#ticket" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/revanth-p-02j2001" },
  { label: "GitHub", href: "https://github.com/Revanth-sabretooth-02" },
  { label: "Email me", href: "mailto:revanthpalani1@gmail.com" },
];

export default function MissionControl() {
  const [activeNode, setActiveNode] = useState(2);
  const [modal, setModal] = useState<ModalData | null>(null);
  const [palOpen, setPalOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);
  const [storyIdx, setStoryIdx] = useState(0);
  const [storySw, setStorySw] = useState(false);
  const [ticketMsg, setTicketMsg] = useState("");

  const skyRef = useRef<HTMLCanvasElement | null>(null);
  const progRef = useRef<HTMLDivElement | null>(null);
  const storyRef = useRef<HTMLElement | null>(null);
  const storyBarRef = useRef<HTMLElement | null>(null);
  const palInputRef = useRef<HTMLInputElement | null>(null);
  const curStoryRef = useRef(-1);

  const filteredCmds = COMMANDS.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  // 1. Metric count-up + scroll reveal observer
  useEffect(() => {
    document.querySelectorAll<HTMLElement>("[data-to]").forEach((el) => {
      const to = Number(el.dataset.to);
      if (!to) return;
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - t0) / 1200, 1);
        el.textContent =
          Math.round(to * (1 - Math.pow(1 - p, 3))) + (el.dataset.suf || "");
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((x) => {
          if (x.isIntersecting) {
            x.target.classList.add("in");
            io.unobserve(x.target);
          }
        }),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // 2. Scroll progress & sticky story
  useEffect(() => {
    let rafId = 0;
    const frame = () => {
      const y = window.scrollY;
      document.body.style.setProperty("--sy", String(Math.min(y, 3000)));
      if (progRef.current) {
        const max = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        progRef.current.style.transform = `scaleX(${y / max})`;
      }
      if (storyRef.current && storyBarRef.current) {
        const r = storyRef.current.getBoundingClientRect();
        const p = Math.min(
          1,
          Math.max(0, -r.top / (r.height - window.innerHeight))
        );
        storyBarRef.current.style.width = `${p * 100}%`;
        const idx = Math.min(
          STORY_STEPS.length - 1,
          Math.floor(p * STORY_STEPS.length)
        );
        if (idx !== curStoryRef.current) {
          curStoryRef.current = idx;
          setStorySw(true);
          window.setTimeout(() => {
            setStoryIdx(idx);
            setStorySw(false);
          }, 180);
        }
      }
    };
    const onScroll = () => {
      rafId = requestAnimationFrame(frame);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    frame();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // 3. Starfield canvas
  useEffect(() => {
    const c = skyRef.current;
    if (!c) return;
    const g = c.getContext("2d");
    if (!g) return;
    const still = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    const cols = [
      "255,255,255",
      "255,255,255",
      "255,255,255",
      "0,229,255",
      "255,46,151",
      "180,150,255",
    ];
    let W = 0,
      H = 0,
      mx = 0,
      my = 0,
      tx = 0,
      ty = 0,
      next = 1500,
      rafId = 0;
    let stars: { x: number; y: number; z: number; t: number; k: string }[] = [];
    const shots: { x: number; y: number; vx: number; vy: number; l: number }[] =
      [];

    const draw = (t: number) => {
      g.clearRect(0, 0, W, H);
      const sy = window.scrollY;
      const L = Math.hypot(W, H);
      const bh = Math.min(H, W) * 0.28;
      g.save();
      g.translate(W / 2 - mx * 80, H / 2 - my * 60 - sy * 0.03);
      g.rotate(Math.atan2(-H, W));
      const gr = g.createLinearGradient(0, -bh, 0, bh);
      gr.addColorStop(0, "rgba(0,229,255,0)");
      gr.addColorStop(0.35, "rgba(0,229,255,.05)");
      gr.addColorStop(0.5, "rgba(160,90,255,.11)");
      gr.addColorStop(0.65, "rgba(255,46,151,.05)");
      gr.addColorStop(1, "rgba(255,46,151,0)");
      g.fillStyle = gr;
      g.fillRect(-L / 2, -bh, L, bh * 2);
      g.restore();

      for (const s of stars) {
        if (!still) s.y += s.z * 0.06;
        const x = (((s.x - mx * s.z * 90) % W) + W) % W;
        const y = (((s.y - my * s.z * 70 - sy * s.z * 0.12) % H) + H) % H;
        const a = still
          ? 0.25 + 0.6 * s.z
          : (0.35 + 0.65 * Math.abs(Math.sin(t * 0.0015 * s.z + s.t))) *
            (0.35 + 0.65 * s.z);
        g.fillStyle = `rgba(${s.k},${a.toFixed(2)})`;
        const r = 0.4 + s.z * 1.3;
        g.fillRect(x, y, r, r);
      }
      for (let i = shots.length - 1; i >= 0; i--) {
        const s = shots[i];
        s.x += s.vx;
        s.y += s.vy;
        s.l--;
        const tl = g.createLinearGradient(
          s.x,
          s.y,
          s.x - s.vx * 10,
          s.y - s.vy * 10
        );
        tl.addColorStop(0, "rgba(255,255,255,.95)");
        tl.addColorStop(0.3, "rgba(0,229,255,.5)");
        tl.addColorStop(1, "rgba(0,229,255,0)");
        g.strokeStyle = tl;
        g.lineWidth = 1.6;
        g.beginPath();
        g.moveTo(s.x, s.y);
        g.lineTo(s.x - s.vx * 10, s.y - s.vy * 10);
        g.stroke();
        if (s.l <= 0) shots.splice(i, 1);
      }
      if (!still && t > next) {
        next = t + 2500 + Math.random() * 4500;
        const sp = 7 + Math.random() * 5;
        shots.push({
          x: W * (0.3 + Math.random() * 0.8),
          y: -10 + Math.random() * H * 0.3,
          vx: -sp * 0.8,
          vy: sp * 0.6,
          l: 80,
        });
      }
    };

    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      c.width = W * d;
      c.height = H * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.min(520, Math.round((W * H) / 5500));
      const L = Math.hypot(W, H),
        px = H / L,
        py = W / L;
      stars = Array.from({ length: n }, () => {
        let x = Math.random() * W,
          y = Math.random() * H;
        if (Math.random() < 0.4) {
          const u = Math.random();
          const p = (Math.random() + Math.random() + Math.random() - 1.5) * H * 0.2;
          x = W * u + px * p;
          y = H * (1 - u) + py * p;
        }
        return {
          x,
          y,
          z: Math.random() * 0.9 + 0.1,
          t: Math.random() * 6.28,
          k: cols[Math.floor(Math.random() * cols.length)],
        };
      });
      if (still) draw(0);
    };

    const loop = (t: number) => {
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;
      draw(t);
      rafId = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("resize", size);
    size();
    if (!still) rafId = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", size);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // 4. Global keyboard shortcuts (Ctrl+K, Escape, Palette arrows)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalOpen(true);
        setQuery("");
        setSel(0);
        setTimeout(() => palInputRef.current?.focus(), 0);
        return;
      }
      if (e.key === "Escape") {
        if (modal) setModal(null);
        if (palOpen) setPalOpen(false);
      }
      if (palOpen) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setSel((s) => Math.min(s + 1, filteredCmds.length - 1));
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          setSel((s) => Math.max(s - 1, 0));
        } else if (e.key === "Enter" && filteredCmds[sel]) {
          runCommand(filteredCmds[sel].href);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modal, palOpen, filteredCmds, sel]);

  const runCommand = (href: string) => {
    setPalOpen(false);
    if (href.startsWith("#")) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.open(href, "_blank", "noopener");
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const id = "RP-" + Math.floor(1000 + Math.random() * 9000);
    const priority = String(d.get("p") || "P2").slice(0, 2);
    const name = String(d.get("n") || "");
    const email = String(d.get("e") || "");
    const company = String(d.get("c") || "-");
    const msg = String(d.get("m") || "");

    const sub = encodeURIComponent(`[${priority}] Ticket ${id} from ${name}`);
    const body = encodeURIComponent(
      `${msg}\n\nName: ${name}\nEmail: ${email}\nCompany: ${company}`
    );
    setTicketMsg(
      `Ticket ${id} is ready. Your email app will open to send it.`
    );
    window.location.href = `mailto:revanthpalani1@gmail.com?subject=${sub}&body=${body}`;
  };

  const currentNode = NODES[activeNode];
  const currentStory = STORY_STEPS[storyIdx];

  return (
    <>
      <div id="prog" ref={progRef} />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <canvas id="sky" ref={skyRef} aria-hidden="true" />

      <div className="wrap">
        <div className="bar" role="banner">
          <div className="status">
            <span className="dot" />
            All systems normal{" "}
            <span className="mono" style={{ color: "var(--mute)", fontWeight: 500 }}>
              · Bengaluru
            </span>
          </div>
          <div className="actions">
            <button
              className="btn"
              id="open-pal"
              aria-label="Open command menu"
              onClick={() => {
                setPalOpen(true);
                setQuery("");
                setSel(0);
                setTimeout(() => palInputRef.current?.focus(), 0);
              }}
            >
              Jump to <kbd>Ctrl K</kbd>
            </button>
            <a className="btn hot" href="#ticket">
              Open a ticket
            </a>
          </div>
        </div>

        <main id="main">
          <section className="hero rv" id="top">
            <div className="card me">
              <div className="avatar" aria-hidden="true">
                RP
              </div>
              <h1>Revanth P</h1>
              <p className="role">
                Cloud Reliability Engineer at Searce. I keep client cloud
                environments secure, stable and cheaper to run.
              </p>
              <ul className="tags">
                <li>GCP</li>
                <li>AWS</li>
                <li>Security</li>
                <li>FinOps</li>
                <li>Python</li>
              </ul>
              <div className="open">
                <span className="dot" />
                Open to new opportunities
              </div>
            </div>
            <div className="card">
              <div className="metrics" id="metrics">
                {METRICS.map((m) => (
                  <div className="m" key={m.label}>
                    <b
                      data-to={m.to ?? ""}
                      data-suf={m.suf ?? ""}
                    >
                      {m.text ?? 0}
                    </b>
                    <span>{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <h2 className="rv">What I run, click a node</h2>
          <section className="map rv" id="map">
            <div className="chips" role="group" aria-label="Skill areas">
              {NODES.map((n, i) => (
                <button
                  key={n.name}
                  className="chip"
                  onClick={() => {
                    setActiveNode(i);
                    setModal({
                      t: n.name,
                      s: n.sub,
                      p: n.blurb,
                      l: n.bullets,
                      g: n.tags,
                    });
                  }}
                >
                  {n.name}
                </button>
              ))}
            </div>

            <div className="card">
              <svg viewBox="0 0 640 360" id="svg" role="group" aria-label="Skills map">
                {NODES.map((n) => (
                  <line
                    key={`line-${n.name}`}
                    className="link"
                    x1="320"
                    y1="180"
                    x2={n.x}
                    y2={n.y}
                  />
                ))}
                <circle
                  cx="320"
                  cy="180"
                  r="48"
                  fill="#07070f"
                  stroke="#FF2E97"
                  strokeWidth="2"
                  style={{ filter: "drop-shadow(0 0 10px #FF2E97)" }}
                />
                <text
                  x="320"
                  y="186"
                  textAnchor="middle"
                  fill="#EDEDFF"
                  fontWeight="700"
                  fontSize="20"
                  fontFamily="var(--font-chakra), sans-serif"
                >
                  Revanth
                </text>
                {NODES.map((n, i) => (
                  <g
                    key={n.name}
                    className={`node${activeNode === i ? " on" : ""}`}
                    tabIndex={0}
                    role="button"
                    aria-label={n.name}
                    aria-pressed={activeNode === i}
                    onMouseEnter={() => setActiveNode(i)}
                    onClick={() => {
                      setActiveNode(i);
                      setModal({
                        t: n.name,
                        s: n.sub,
                        p: n.blurb,
                        l: n.bullets,
                        g: n.tags,
                      });
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveNode(i);
                        setModal({
                          t: n.name,
                          s: n.sub,
                          p: n.blurb,
                          l: n.bullets,
                          g: n.tags,
                        });
                      }
                    }}
                  >
                    <circle cx={n.x} cy={n.y} r="38" />
                    <text x={n.x} y={n.y + 4}>
                      {n.name}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            <div className="card detail" aria-live="polite">
              <h3>{currentNode.name}</h3>
              <div className="mono" style={{ color: "var(--blue)", fontSize: ".85rem" }}>
                {currentNode.sub}
              </div>
              <ul>
                {currentNode.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <p className="hint">Hover to preview, click for the full summary.</p>
            </div>
          </section>

          <h2 className="rv">My journey, keep scrolling</h2>
          <section className="story" id="story" ref={storyRef}>
            <ul className="sr">
              {STORY_STEPS.map((s) => (
                <li key={s.year}>
                  {s.year}: {s.title}. {s.body}
                </li>
              ))}
            </ul>
            <div className="stick" aria-hidden="true">
              <div className={`scene card${storySw ? " sw" : ""}`}>
                <div className="yr mono">{currentStory.year}</div>
                <h3>{currentStory.title}</h3>
                <p>{currentStory.body}</p>
                <div className="rail">
                  <i ref={storyBarRef} />
                </div>
                <div className="steps">
                  {STORY_STEPS.map((s, j) => (
                    <span key={s.year} className={j <= storyIdx ? "on" : ""}>
                      {s.year.slice(0, 4)}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <h2 className="rv">Certifications</h2>
          <div className="certs rv" id="certs">
            {CERTS.map((c) => (
              <button
                key={c.name}
                className={`cert${c.star ? " star" : ""}`}
                onClick={() =>
                  setModal({
                    t: c.name,
                    s: c.meta,
                    p: "Earned and verifiable on my Credly profile.",
                    g: [c.meta.split(" · ")[0]],
                  })
                }
              >
                {c.name}
                <small>{c.meta}</small>
              </button>
            ))}
          </div>

          <h2 className="rv" id="projects">
            Projects
          </h2>
          <div className="projects rv" id="proj">
            {PROJECTS.map((p) => (
              <button
                key={p.title}
                className="card pj"
                onClick={() =>
                  setModal({
                    t: p.title,
                    s: p.when,
                    p: p.desc,
                    g: p.stack.split(" · "),
                  })
                }
              >
                <span className="when mono">{p.when}</span>
                <span className="pt">{p.title}</span>
                <span className="pd">{p.desc}</span>
                <span className="stack mono">{p.stack}</span>
              </button>
            ))}
          </div>

          <h2 className="rv" id="ticket">
            Open a ticket
          </h2>
          <section className="card rv">
            <form id="f" onSubmit={handleSubmit}>
              <label>
                Your name
                <input name="n" required autoComplete="name" />
              </label>
              <label>
                Your email
                <input name="e" type="email" required autoComplete="email" />
              </label>
              <label>
                Priority
                <select name="p" defaultValue="P2 Hiring conversation">
                  <option>P3 General question</option>
                  <option>P2 Hiring conversation</option>
                  <option>P1 Urgent opportunity</option>
                </select>
              </label>
              <label>
                Company
                <input name="c" autoComplete="organization" />
              </label>
              <label className="full">
                Message
                <textarea name="m" rows={4} required />
              </label>
              <div className="full">
                <button className="btn hot" type="submit">
                  Submit ticket
                </button>{" "}
                {ticketMsg && (
                  <span id="ok" role="status" style={{ display: "inline" }}>
                    {ticketMsg}
                  </span>
                )}
              </div>
            </form>
            <div className="links">
              <a className="btn" href="mailto:revanthpalani1@gmail.com">
                revanthpalani1@gmail.com
              </a>
              <a
                className="btn"
                href="https://www.linkedin.com/in/revanth-p-02j2001"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="btn"
                href="https://github.com/Revanth-sabretooth-02"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a
                className="btn"
                href="https://www.credly.com/users/revanth-p.3b054e92"
                target="_blank"
                rel="noreferrer"
              >
                Credly
              </a>
            </div>
          </section>
        </main>

        <footer>© 2026 Revanth P · Designed and built by me</footer>
      </div>

      {/* Detail Modal */}
      <div
        id="mod"
        className={modal ? "show" : ""}
        role="dialog"
        aria-modal="true"
        aria-labelledby="m-t"
        onClick={(e) => {
          if ((e.target as HTMLElement).id === "mod") setModal(null);
        }}
      >
        <div className="mbox">
          <button
            className="x"
            id="m-x"
            aria-label="Close"
            onClick={() => setModal(null)}
          >
            ✕
          </button>
          <h3 id="m-t">{modal?.t}</h3>
          <div
            id="m-s"
            className="mono"
            style={{ color: "var(--blue)", fontSize: ".85rem", marginTop: 4 }}
          >
            {modal?.s}
          </div>
          <p id="m-p" style={{ color: "var(--mute)" }}>
            {modal?.p}
          </p>
          <div id="m-g">
            {modal?.g?.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <ul id="m-l" style={{ color: "var(--mute)", paddingLeft: 18 }}>
            {modal?.l?.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <a
            className="btn hot"
            href="#ticket"
            id="m-a"
            onClick={() => setModal(null)}
          >
            Ask me about this
          </a>
        </div>
      </div>

      {/* Command Palette */}
      <div
        id="pal"
        className={palOpen ? "show" : ""}
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        onClick={(e) => {
          if ((e.target as HTMLElement).id === "pal") setPalOpen(false);
        }}
      >
        <div className="box">
          <input
            id="q"
            ref={palInputRef}
            aria-label="Search commands"
            placeholder="Type a command…"
            autoComplete="off"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSel(0);
            }}
          />
          <ul id="res" role="listbox" aria-label="Commands">
            {filteredCmds.map((a, i) => (
              <li
                key={a.label}
                role="option"
                aria-selected={i === sel}
                className={i === sel ? "sel" : ""}
                onClick={() => runCommand(a.href)}
              >
                {a.label}
                <span className="mono" style={{ color: "var(--mute)" }}>
                  {a.href.startsWith("#") ? "go" : "open"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}