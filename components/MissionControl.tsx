"use client";

import { useEffect, useRef, useState } from "react";

type ModalData = { t: string; s?: string; p?: string; l?: string[]; g?: string[]; href?: string; hl?: string; arch?: string[]; pdf?: string; onDownload?: () => void };

const METRICS: { to?: number; suf?: string; text?: string; label: string }[] = [
  { to: 40, suf: "+", label: "GCP projects secured" },
  { to: 15, suf: "+", label: "client accounts" },
  { to: 20, suf: "%", label: "monthly spend cut (~)" },
  { to: 100, suf: "%", label: "SLA compliance" },
  { to: 100, suf: "+", label: "incidents resolved per month" },
  { text: "$24–25K", label: "BigQuery savings per year" },
];

const NODES = [
  {
    name: "GCP", sub: "Core platform", x: 320, y: 55,
    bullets: [
      "End-to-end GCP infrastructure for 15+ client accounts and 40+ projects",
      "Monthly zero-downtime OS patching and machine image upgrades",
      "Quarterly infrastructure reviews with clear fixes",
    ],
    blurb: "My home turf: I run end-to-end GCP environments for client teams, keeping them patched, tidy and easy to audit.",
    tags: ["Compute", "BigQuery", "IAM", "Patching"],
  },
  {
    name: "Security", sub: "Guardrails", x: 500, y: 102,
    bullets: [
      "VPC Service Controls, firewall rules, KMS and Secret Manager",
      "API key restrictions and rotations to stop credential abuse",
      "Org Policies, spend caps and anomaly alerts across 15+ accounts",
    ],
    blurb: "I put guardrails in place before problems happen: locked-down networks, protected secrets and billing limits that stop credential abuse.",
    tags: ["VPC-SC", "KMS", "Secret Manager", "Org Policies"],
  },
  {
    name: "FinOps", sub: "Cost control", x: 544, y: 208,
    bullets: [
      "Moved BigQuery datasets from logical to physical billing, saving about $24K–$25K a year with zero query impact",
      "Cut monthly cloud spend by ~20% by rightsizing idle disks and over-provisioned VMs",
      "Ran monthly Cloud Wellness and FinOps reviews",
    ],
    blurb: "I find where cloud money leaks and plug it, without slowing anyone down.",
    tags: ["BigQuery", "Rightsizing", "Billing"],
  },
  {
    name: "Automation", sub: "Python and Bash", x: 220, y: 293,
    bullets: [
      "Scripts for routine operations and VM maintenance",
      "Serverless posture and FinOps pipeline on Cloud Run with BigQuery and Looker Studio",
      "Less manual effort, fewer human errors",
    ],
    blurb: "If I do something twice, I script it. Python and Bash handle patching, maintenance and posture checks.",
    tags: ["Python", "Bash", "Cloud Run", "Scheduler"],
  },
  {
    name: "Containers", sub: "Docker and Kubernetes", x: 96, y: 208,
    bullets: ["Docker, Kubernetes and GKE for client workloads", "Cloud Run and Cloud Scheduler for scheduled jobs"],
    blurb: "Containerised workloads on Docker, Kubernetes and GKE, with scheduled jobs on Cloud Run.",
    tags: ["Docker", "Kubernetes", "GKE"],
  },
  {
    name: "Monitoring", sub: "Observability", x: 420, y: 293,
    bullets: [
      "Grafana, Datadog and PMM for production health",
      "Triage and resolve 100+ incidents a month by criticality",
      "100% SLA compliance and Performer for Q1 2026",
    ],
    blurb: "Dashboards and alerts that catch trouble early, so incidents are resolved within SLA.",
    tags: ["Grafana", "Datadog", "PMM"],
  },
  {
    name: "Multi-cloud", sub: "AWS and Azure", x: 140, y: 102,
    bullets: [
      "Serverless app on AWS Lambda and API Gateway with CloudWatch",
      "AWS Cloud Practitioner certified, working knowledge of Azure",
    ],
    blurb: "Hands-on AWS with a serverless project and certification, plus working Azure knowledge.",
    tags: ["AWS Lambda", "API Gateway", "CloudWatch", "Azure"],
  },
];

const CREDLY = "https://www.credly.com/users/revanth-p.3b054e92";

const CERTS: { name: string; provider: string; year: string; about: string; star?: boolean; badge?: string }[] = [
  { name: "Professional Cloud Security Engineer", provider: "Google Cloud", year: "2026", about: "Validates the ability to design, build and manage secure infrastructure on Google Cloud: identity, networking, data protection and compliance." , badge: "/badges/pcse.png" },
  { name: "Generative AI Leader", provider: "Google Cloud", year: "2026", badge: "/badges/gen-ai-leader.png", about: "Foundational, business-level understanding of how generative AI can transform organisations, and of Google Cloud's gen AI offerings and AI-first approach." },
  { name: "Professional Cloud Architect", provider: "Google Cloud", year: "2025", about: "Validates the ability to design and plan reliable, secure and cost-aware cloud solution architectures on Google Cloud.", badge: "/badges/pca.png" },
  { name: "Associate Cloud Engineer", provider: "Google Cloud", year: "2024", about: "Validates hands-on skills to deploy applications, monitor operations and manage solutions on Google Cloud.", badge: "/badges/ace.png" },
  { name: "Cloud Digital Leader", provider: "Google Cloud", year: "2024", about: "Foundational knowledge of cloud concepts and Google Cloud products, and how they help organisations.", badge: "/badges/cdl.png" },
  { name: "Claude Certified Architect – Foundations", provider: "Anthropic", year: "2026", star: true, about: "Foundations-level credential from Anthropic for designing and building solutions with Claude.", badge: "/badges/ccaf.png" },
  { name: "Cloud Practitioner", provider: "AWS", year: "2024", about: "Foundational understanding of the AWS Cloud: core services, security, pricing and support.", badge: "/badges/aws-ccp.png" },
];

const SECTIONS = [
  { id: "top", label: "Hero" },
  { id: "map", label: "What I run" },
  { id: "story", label: "Journey" },
  { id: "experience", label: "Experience" },
  { id: "certs", label: "Certs" },
  { id: "projects", label: "Projects" },
  { id: "ticket", label: "Contact" },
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
  { year: "2019–2023", title: "Engineering foundations", body: "B.E. in Computer Science at Rajiv Gandhi Institute of Technology, Bengaluru." },
  { year: "2024", title: "Cloud career begins", body: "Joined Searce and earned Associate Cloud Engineer, Cloud Digital Leader and AWS Cloud Practitioner." },
  { year: "2025", title: "Going deeper", body: "Professional Cloud Architect, plus a Zero Trust portfolio gateway built on Firebase and Secret Manager." },
  { year: "2026", title: "Security and impact", body: "Professional Cloud Security Engineer, Generative AI Leader, Claude Certified Architect, Performer for Q1 2026 and a FinOps assessment engine." },
];

const COMMANDS = [
  { label: "Impact numbers", href: "#top" },
  { label: "Skills map", href: "#map" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certs" },
  { label: "Projects", href: "#projects" },
  { label: "Open a ticket", href: "#ticket" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/revanth-p-02j2001" },
  { label: "GitHub", href: "https://github.com/Revanth-sabretooth-02" },
  { label: "Email me", href: "mailto:revanthpalani1@gmail.com" },
];

const TECH = ["GCP", "AWS", "Azure", "Kubernetes", "GKE", "Docker", "Terraform", "Python", "Bash", "BigQuery", "Datadog", "Grafana", "Secret Manager", "VPC-SC", "FinOps"];

const EXPERIENCE = [
  ["~$24K–$25K a year saved", " on BigQuery storage by auditing compression ratios, running a POC and moving datasets from logical to physical billing, with zero query impact."],
  ["~20% lower monthly cloud spend", " through monthly Cloud Wellness and FinOps reviews, rightsizing idle disks and over-provisioned VMs."],
  ["Billing guardrails across 15+ accounts (40+ GCP projects):", " Org Policies, API key restrictions, spend caps and anomaly alerts."],
  ["Security hardening:", " VPC Service Controls, firewall rules, KMS, Secret Manager and API key rotations across 15+ client accounts."],
  ["Automation:", " Python and Bash scripts for zero-downtime monthly OS patching and machine image upgrades across 15+ GCP projects."],
  ["Disaster Recovery (DR) drills:", " Collaborated with the team to execute and validate DR drills for client environments, verifying failover readiness, RTO/RPO targets, and documented runbooks to strengthen resilience across cloud workloads."],
  ["100+ incidents a month", " triaged and resolved by criticality with Grafana, Datadog and PMM, at 100% SLA compliance. Performer for Q1 2026."],
];

// Graph geometry: a wide stage for desktop/tablet and a tall stage for phones (keeps labels readable)
const LAYOUT = {
  wide: { w: 640, h: 320, cx: 320, cy: 160, rx: 235, ry: 116, cw: 120 },
  tall: { w: 400, h: 460, cx: 200, cy: 230, rx: 128, ry: 172, cw: 112 },
};
// Order of nodes around the ring (indexes into NODES) so neighbours are the connected ones
const RING = [0, 1, 2, 5, 3, 4, 6];
const CAT: Record<string, [string, string]> = {
  GCP: ["PLATFORM", "#00E5FF"],
  Security: ["GUARDRAILS", "#FF2E97"],
  FinOps: ["COST CONTROL", "#FCEE0A"],
  Automation: ["PIPELINES", "#2BFF88"],
  Containers: ["RUNTIME", "#4FC3FF"],
  Monitoring: ["OBSERVABILITY", "#B794FF"],
  "Multi-cloud": ["AWS · AZURE", "#FF9900"],
};

const NODE_META: Record<string, string> = {
  GCP: "40+ projects · 15+ accounts",
  Security: "15+ accounts hardened",
  FinOps: "$24–25K/yr · ~20% spend cut",
  Automation: "15+ projects patched monthly",
  Containers: "GKE · Cloud Run · Docker",
  Monitoring: "100+ incidents/mo · 100% SLA",
  "Multi-cloud": "AWS + Azure",
};

// [from, to]: "from" feeds "to". Indexes follow the NODES array order.
const EDGES: [number, number][] = [[0, 1], [1, 2], [5, 2], [3, 5], [4, 3], [6, 4], [6, 0]];

// Drop your photo at public/images/profile.jpg (square, about 600x600). These paths are tried in order.
const PHOTO_PATHS = ["/images/profile.jpg", "/images/profile.png", "/images/profile.webp", "/profile.jpg", "/profile.png"];

const PILLARS = [
  "Operational Excellence",
  "Security",
  "Reliability",
  "Performance Efficiency",
  "Cost Optimisation",
  "Sustainability",
];

// Types a line, holds, erases it, then moves to the next. Fixed-height box so nothing below shifts.
function TypeCycle({ lines }: { lines: string[] }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [phase, setPhase] = useState<"type" | "hold" | "erase">("type");
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mr = window.matchMedia("(prefers-reduced-motion:reduce)");
    const sync = () => setStill(mr.matches);
    sync();
    mr.addEventListener("change", sync);
    return () => mr.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (still) {
      const id = setInterval(() => setI((x) => (x + 1) % lines.length), 2800);
      return () => clearInterval(id);
    }
    const w = lines[i];
    const delay = phase === "hold" ? 1800 : phase === "erase" ? 18 : 45;
    const t = setTimeout(() => {
      if (phase === "type") {
        if (n < w.length) setN(n + 1);
        else setPhase("hold");
      } else if (phase === "hold") {
        setPhase("erase");
      } else if (n > 0) {
        setN(n - 1);
      } else {
        setI((i + 1) % lines.length);
        setPhase("type");
      }
    }, delay);
    return () => clearTimeout(t);
  }, [still, i, n, phase, lines]);

  const text = still ? lines[i] : lines[i].slice(0, n);
  return (
    <div className="tcycle">
      <span className="sr">Architecture pillars: {lines.join(", ")}.</span>
      <span className="tline mono" aria-hidden="true">
        {text}
        <span className="caret">|</span>
      </span>
    </div>
  );
}

const ARCH: Record<string, string[]> = {
  "Serverless Cloud Posture & FinOps Engine": ["Cloud Scheduler", "Cloud Run (Python Pipeline)", "Well-Architected & FinOps Checks", "BigQuery", "Looker Studio Dashboard"],
  "Zero Trust Secure Portfolio Gateway": ["Visitor", "Next.js Gateway", "Firebase Auth", "GCP Secret Manager", "Workspace IRM (View-Only Policy)"],
  "Serverless App on AWS Lambda": ["Client", "API Gateway (REST)", "AWS Lambda", "CloudWatch Monitoring & Logs"],
};

function wrapText(t: string, max: number) {
  const lines: string[] = [];
  let cur = "";
  for (const w of t.split(" ")) {
    if ((cur + " " + w).trim().length > max && cur) {
      lines.push(cur);
      cur = w;
    } else cur = (cur + " " + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
}

// Service-flow diagram with data packets travelling along each connector
function Blueprint({ nodes }: { nodes: string[] }) {
  const [vertical, setVertical] = useState(false);
  const [still, setStill] = useState(false);
  useEffect(() => {
    const mw = window.matchMedia("(max-width:700px)");
    const mr = window.matchMedia("(prefers-reduced-motion:reduce)");
    const sync = () => {
      setVertical(mw.matches);
      setStill(mr.matches);
    };
    sync();
    mw.addEventListener("change", sync);
    mr.addEventListener("change", sync);
    return () => {
      mw.removeEventListener("change", sync);
      mr.removeEventListener("change", sync);
    };
  }, []);

  const n = nodes.length;
  const nw = vertical ? 230 : 112;
  const nh = vertical ? 44 : 62;
  const W = vertical ? 280 : 720;
  const gap = vertical ? 26 : (W - n * nw) / (n - 1);
  const H = vertical ? n * (nh + gap) - gap + 8 : nh + 60;
  const pos = nodes.map((_, i) => (vertical ? { x: 25, y: 4 + i * (nh + gap) } : { x: i * (nw + gap), y: 30 }));

  return (
    <svg className="bp" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Flow: ${nodes.join(" to ")}`}>
      {nodes.slice(1).map((_, i) => {
        const a = pos[i];
        const b = pos[i + 1];
        const d = vertical
          ? `M${a.x + nw / 2} ${a.y + nh} L${b.x + nw / 2} ${b.y}`
          : `M${a.x + nw} ${a.y + nh / 2} L${b.x} ${b.y + nh / 2}`;
        return (
          <g key={`c-${i}`}>
            <path d={d} className="bpl" />
            {!still && (
              <circle r="3.4" className="pk">
                <animateMotion dur="1.8s" begin={`${i * 0.5}s`} repeatCount="indefinite" path={d} />
              </circle>
            )}
          </g>
        );
      })}
      {nodes.map((label, i) => {
        const lines = wrapText(label, vertical ? 30 : 16);
        const { x, y } = pos[i];
        const y0 = y + nh / 2 - ((lines.length - 1) * 13) / 2 + 4;
        return (
          <g key={label} className={i === 0 ? "n0" : i === n - 1 ? "nl" : ""}>
            <rect x={x} y={y} width={nw} height={nh} rx="6" />
            {lines.map((ln, k) => (
              <text key={k} x={x + nw / 2} y={y0 + k * 13}>{ln}</text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

// 3D tilt with real spring physics + cursor-following border glow
function ProjectCard({ p, onOpen }: { p: (typeof PROJECTS)[number]; onOpen: () => void }) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const st = useRef({ rx: 0, ry: 0, vx: 0, vy: 0, tx: 0, ty: 0, raf: 0 });

  const run = () => {
    const s = st.current;
    if (s.raf) return;
    const step = () => {
      s.vx = (s.vx + (s.tx - s.rx) * 0.12) * 0.78;
      s.vy = (s.vy + (s.ty - s.ry) * 0.12) * 0.78;
      s.rx += s.vx;
      s.ry += s.vy;
      ref.current?.style.setProperty("--rx", `${s.rx}deg`);
      ref.current?.style.setProperty("--ry", `${s.ry}deg`);
      const moving = Math.abs(s.vx) + Math.abs(s.vy) + Math.abs(s.tx - s.rx) + Math.abs(s.ty - s.ry) > 0.02;
      s.raf = moving ? requestAnimationFrame(step) : 0;
    };
    s.raf = requestAnimationFrame(step);
  };
  useEffect(() => () => cancelAnimationFrame(st.current.raf), []);

  const move = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!window.matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    e.currentTarget.style.setProperty("--mx", `${x}px`);
    e.currentTarget.style.setProperty("--my", `${y}px`);
    st.current.ty = (x / r.width - 0.5) * 12;
    st.current.tx = (0.5 - y / r.height) * 12;
    run();
  };
  const leave = () => {
    st.current.tx = 0;
    st.current.ty = 0;
    run();
  };

  return (
    <button ref={ref} className="card pj" onClick={onOpen} onMouseMove={move} onMouseLeave={leave}>
      <span className="circ" aria-hidden="true" />
      <svg className="trace" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 46 H26 V24 H58 V42 H100" />
        <path d="M0 12 H18 V30 H44" />
        <path d="M100 10 H76 V26" />
      </svg>
      <span className="when mono">{p.when}</span>
      <span className="pt">{p.title}</span>
      <span className="pd">{p.desc}</span>
      <span className="stack mono">{p.stack}</span>
    </button>
  );
}

function tiltMove(e: React.MouseEvent<HTMLElement>, max = 8) {
  if (!window.matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  e.currentTarget.style.setProperty("--ry", `${(x - 0.5) * max}deg`);
  e.currentTarget.style.setProperty("--rx", `${(0.5 - y) * max}deg`);
}
function tiltReset(e: React.MouseEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

const SOCIALS: { name: string; href: string; kind: "fill" | "line"; d: string[] }[] = [
  { name: "GitHub", href: "https://github.com/Revanth-sabretooth-02", kind: "fill", d: ["M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"] },
  { name: "Email", href: "mailto:revanthpalani1@gmail.com", kind: "line", d: ["M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", "m3 7 9 6 9-6"] },
  { name: "Credly", href: CREDLY, kind: "line", d: ["M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12z", "m8.5 14-1.5 8 5-3 5 3-1.5-8"] },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/revanth-p-02j2001", kind: "fill", d: ["M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"] },
];

function SocialLinks({ className }: { className: string }) {
  return (
    <div className={className}>
      {SOCIALS.map((l) => (
        <a
          key={l.name}
          href={l.href}
          aria-label={l.name}
          title={l.name}
          target={l.href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          onMouseMove={(e) => tiltMove(e, 10)}
          onMouseLeave={tiltReset}
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
            {...(l.kind === "fill"
              ? { fill: "currentColor" }
              : { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const })}
          >
            {l.d.map((x) => (
              <path key={x} d={x} />
            ))}
          </svg>
        </a>
      ))}
    </div>
  );
}

function Logo({ p }: { p: string }) {
  if (p === "Google Cloud")
    return (
      <span className="lg" style={{ background: "#fff" }}>
        <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
          <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
          <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
          <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z" />
        </svg>
      </span>
    );
  if (p === "Anthropic")
    return (
      <span className="lg" style={{ background: "#F0EEE6" }}>
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <path fill="#191919" d="M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z" />
        </svg>
      </span>
    );
  return (
    <span className="lg" style={{ background: "#232F3E" }}>
      <svg viewBox="0 0 48 36" width="36" height="27" aria-hidden="true">
        <text x="24" y="17" textAnchor="middle" fontSize="18" fontWeight="700" fill="#fff" fontFamily="Arial, sans-serif">aws</text>
        <path d="M7 24c10 6 25 6 35-1" fill="none" stroke="#FF9900" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M37 19.5l6 3.5-6.5 3" fill="none" stroke="#FF9900" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function CertCard({ c, onOpen, flat = false }: { c: (typeof CERTS)[number]; onOpen: () => void; flat?: boolean }) {
  const [badgeOk, setBadgeOk] = useState(false);
  useEffect(() => {
    if (!c.badge) return;
    const im = new window.Image();
    im.onload = () => setBadgeOk(true);
    im.src = c.badge;
  }, [c.badge]);
  const tilt = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!window.matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const s = e.currentTarget.style;
    s.setProperty("--ry", `${(x - 0.5) * 14}deg`);
    s.setProperty("--rx", `${(0.5 - y) * 14}deg`);
    s.setProperty("--mx", `${x * 100}%`);
    s.setProperty("--my", `${y * 100}%`);
  };
  const reset = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };
  return (
    <button className={`cc${c.star ? " star" : ""}${flat ? " flat" : ""}`} onClick={onOpen} onMouseMove={flat ? undefined : tilt} onMouseLeave={flat ? undefined : reset}>
      {badgeOk ? (
        <span className="lg bd">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.badge} alt="" />
        </span>
      ) : (
        <Logo p={c.provider} />
      )}
      <span className="cy mono">{c.year}</span>
      <span className="cn">{c.name}</span>
      <span className="cm">{c.provider}</span>
      <span className="ct">✓ Verified · tap for details</span>
    </button>
  );
}

// Upright horizontal turntable: every card only uses rotateY + translateZ (no tilt), then counter-rotates to face the viewer.
function CertCarousel({ items, onOpen }: { items: typeof CERTS; onOpen: (c: (typeof CERTS)[number]) => void }) {
  const n = items.length;
  const R = Math.round(118 / Math.tan(Math.PI / n)) + 105;
  const slots = useRef<(HTMLDivElement | null)[]>([]);
  const angle = useRef(0);
  const target = useRef<number | null>(null);
  const paused = useRef(false);
  const dragging = useRef(false);
  const moved = useRef(false);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (t: number) => {
      const dt = Math.min(64, t - last);
      last = t;
      if (target.current !== null) {
        angle.current += (target.current - angle.current) * 0.12;
        if (Math.abs(target.current - angle.current) < 0.1) {
          angle.current = target.current;
          target.current = null;
        }
      } else if (!paused.current && !dragging.current) {
        angle.current += dt * 0.006; // about 6 degrees per second
      }
      slots.current.forEach((el, i) => {
        if (!el) return;
        let a = ((i * 360) / n + angle.current) % 360;
        if (a > 180) a -= 360;
        if (a < -180) a += 360;
        const depth = (Math.cos((a * Math.PI) / 180) + 1) / 2; // 1 = front, 0 = back
        el.style.transform = `rotateY(${a}deg) translateZ(${R}px) rotateY(${-a}deg) scale(${0.72 + 0.28 * depth})`;
        el.style.opacity = String(0.3 + 0.7 * depth);
        el.style.pointerEvents = depth > 0.82 ? "auto" : "none";
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [n, R]);

  const step = (dir: number) => {
    const s = 360 / n;
    target.current = Math.round(angle.current / s) * s + dir * s;
  };

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest(".cnav")) return;
    const x0 = e.clientX;
    const a0 = angle.current;
    dragging.current = true;
    moved.current = false;
    target.current = null;
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - x0;
      if (Math.abs(dx) > 5) moved.current = true;
      angle.current = a0 + dx * 0.35;
    };
    const up = () => {
      dragging.current = false;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      setTimeout(() => (moved.current = false), 60);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return (
    <div
      className="car"
      onPointerDown={onDown}
      onClickCapture={(e) => {
        if (moved.current) {
          e.stopPropagation();
          e.preventDefault();
        }
      }}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <div className="ring">
        {items.map((c, i) => (
          <div className="slot" key={c.name} ref={(el) => { slots.current[i] = el; }}>
            <CertCard c={c} flat onOpen={() => onOpen(c)} />
          </div>
        ))}
      </div>
      <button className="cnav l" aria-label="Previous certification" onClick={() => step(1)}>‹</button>
      <button className="cnav r" aria-label="Next certification" onClick={() => step(-1)}>›</button>
    </div>
  );
}

export default function MissionControl() {
  const [activeNode, setActiveNode] = useState(2);
  const [modal, setModal] = useState<ModalData | null>(null);
  const [palOpen, setPalOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);
  const [storyIdx, setStoryIdx] = useState(0);
  const [storySw, setStorySw] = useState(false);
  const [ticketMsg, setTicketMsg] = useState("");
  const [certFilter, setCertFilter] = useState("All");
  const [activeSec, setActiveSec] = useState("top");
  const navRef = useRef<HTMLElement | null>(null);
  const [focusNode, setFocusNode] = useState<number | null>(null);
  const [cam, setCam] = useState({ k: 1, x: 0, y: 0 });
  const [anim, setAnim] = useState(true);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const dragMoved = useRef(false);
  const [reduce, setReduce] = useState(false);
  const [tall, setTall] = useState(false);
  const L = tall ? LAYOUT.tall : LAYOUT.wide;
  const pos = NODES.map((_, i) => {
    const a = ((-90 + RING.indexOf(i) * (360 / NODES.length)) * Math.PI) / 180;
    return { x: Math.round(L.cx + L.rx * Math.cos(a)), y: Math.round(L.cy + L.ry * Math.sin(a)) };
  });
  const [ring, setRing] = useState(false);
  const [photoSrc, setPhotoSrc] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    const tryNext = (i: number) => {
      if (i >= PHOTO_PATHS.length) return;
      const im = new window.Image();
      im.onload = () => alive && setPhotoSrc(PHOTO_PATHS[i]);
      im.onerror = () => tryNext(i + 1);
      im.src = PHOTO_PATHS[i];
    };
    tryNext(0);
    return () => {
      alive = false;
    };
  }, []);

  // resume: ask for access, then view / download with a personal code
  const [showReq, setShowReq] = useState(false);
  const [reqBusy, setReqBusy] = useState(false);
  const [reqMsg, setReqMsg] = useState("");
  const [showCode, setShowCode] = useState(false);
  const [code, setCode] = useState("");
  const [dlMsg, setDlMsg] = useState("");
  const [dlBusy, setDlBusy] = useState(false);

  const sendRequest = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    setReqBusy(true);
    setReqMsg("");
    try {
      const res = await fetch("/api/resume/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: d.get("rn"), email: d.get("re"), company: d.get("rc") }),
      });
      if (res.ok) {
        setReqMsg("Request sent. I will email you a personal code soon.");
        form.reset();
      } else {
        const j = await res.json().catch(() => ({}));
        setReqMsg(j.error || "Could not send. Please use the ticket form below.");
        if (res.status >= 500) requestAccess();
      }
    } catch {
      setReqMsg("Network error. Please use the ticket form below.");
    } finally {
      setReqBusy(false);
    }
  };

  const getResume = async (action: "view" | "download") => {
    setDlBusy(true);
    setDlMsg("");
    try {
      const res = await fetch("/api/resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, action }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setDlMsg(j.error || "Could not open the resume.");
        return;
      }
      const url = URL.createObjectURL(await res.blob());
      if (action === "view") {
        openModal({ t: "Resume", s: "Revanth P · Cloud Reliability Engineer", pdf: url, onDownload: () => getResume("download") });
      } else {
        const a = document.createElement("a");
        a.href = url;
        a.download = "Revanth_P_Resume.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        setDlMsg("Downloaded. Thanks for reading!");
      }
    } catch {
      setDlMsg("Network error. Please try again.");
    } finally {
      setDlBusy(false);
    }
  };
  const formRef = useRef<HTMLFormElement | null>(null);

  const skyRef = useRef<HTMLCanvasElement | null>(null);
  const progRef = useRef<HTMLDivElement | null>(null);
  const storyRef = useRef<HTMLElement | null>(null);
  const storyBarRef = useRef<HTMLElement | null>(null);
  const palInputRef = useRef<HTMLInputElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const curStoryRef = useRef(-1);

  const filteredCmds = COMMANDS.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  const openModal = (d: ModalData) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setModal(d);
  };
  const closeModal = () => {
    if (modal?.pdf) URL.revokeObjectURL(modal.pdf);
    setModal(null);
    lastFocus.current?.focus?.({ preventScroll: true });
  };
  const openNode = (i: number) => {
    const n = NODES[i];
    setActiveNode(i);
    openModal({ t: n.name, s: n.sub, p: n.blurb, l: n.bullets, g: n.tags });
  };
  const openPalette = () => {
    setPalOpen(true);
    setQuery("");
    setSel(0);
    setTimeout(() => palInputRef.current?.focus(), 0);
  };
  const runCommand = (href: string) => {
    setPalOpen(false);
    if (href.startsWith("#")) document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    else window.open(href, "_blank", "noopener");
  };

  useEffect(() => {
    if (modal) closeBtnRef.current?.focus();
  }, [modal]);

  // Metric count-up + scroll reveal
  useEffect(() => {
    document.querySelectorAll<HTMLElement>("[data-to]").forEach((el) => {
      const to = Number(el.dataset.to);
      if (!to) return;
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - t0) / 1200, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + (el.dataset.suf || "");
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

  // Graph: Ctrl/Cmd + scroll (or trackpad pinch) zooms toward the cursor
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const lay = tall ? LAYOUT.tall : LAYOUT.wide;
    const onWheel = (e: WheelEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const sc = Math.min(rect.width / lay.w, rect.height / lay.h);
      const px = (e.clientX - (rect.left + (rect.width - lay.w * sc) / 2)) / sc;
      const py = (e.clientY - (rect.top + (rect.height - lay.h * sc) / 2)) / sc;
      setAnim(false);
      setCam((c) => {
        const k = Math.min(3, Math.max(0.6, c.k * Math.exp(-e.deltaY * 0.01)));
        const r = k / c.k;
        return { k, x: px - (px - c.x) * r, y: py - (py - c.y) * r };
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [tall]);

  // New stage shape on phones: start from a clean view
  useEffect(() => {
    setCam({ k: 1, x: 0, y: 0 });
    setFocusNode(null);
  }, [tall]);

  // Motion preference + screen size decide what the 3D carousel, graph stage and packets do
  useEffect(() => {
    const mr = window.matchMedia("(prefers-reduced-motion:reduce)");
    const mw = window.matchMedia("(min-width:900px)");
    const mt = window.matchMedia("(max-width:760px)");
    const sync = () => {
      setReduce(mr.matches);
      setRing(!mr.matches);
      setTall(mt.matches);
    };
    sync();
    [mr, mw, mt].forEach((q) => q.addEventListener("change", sync));
    return () => [mr, mw, mt].forEach((q) => q.removeEventListener("change", sync));
  }, []);

  // Section nav (phones/tablets): highlight the section on screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActiveSec(e.target.id)),
      { rootMargin: "-35% 0px -55% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    const el = nav?.querySelector<HTMLElement>(`[data-sec="${activeSec}"]`);
    if (nav && el) nav.scrollTo({ left: el.offsetLeft - nav.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [activeSec]);

  // Scroll progress + sticky story
  useEffect(() => {
    let rafId = 0;
    const touchFx = window.matchMedia("(hover:none)").matches && !window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    const tiltEls = touchFx ? Array.from(document.querySelectorAll<HTMLElement>(".pj, .m")) : [];
    const scrollTilt = () => {
      const vh = window.innerHeight;
      tiltEls.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const c = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
        el.style.setProperty("--rx", `${(-c * 8).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${((i % 2 ? 1 : -1) * c * 3).toFixed(2)}deg`);
      });
    };
    const frame = () => {
      const y = window.scrollY;
      document.body.style.setProperty("--sy", String(Math.min(y, 3000)));
      scrollTilt();
      if (progRef.current) {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        progRef.current.style.transform = `scaleX(${y / max})`;
      }
      if (storyRef.current && storyBarRef.current) {
        const r = storyRef.current.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
        storyBarRef.current.style.width = `${p * 100}%`;
        const idx = Math.min(STORY_STEPS.length - 1, Math.floor(p * STORY_STEPS.length));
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

  // Starfield + milky way + shooting stars
  useEffect(() => {
    const c = skyRef.current;
    if (!c) return;
    const g = c.getContext("2d");
    if (!g) return;
    const still = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    const cols = ["255,255,255", "255,255,255", "255,255,255", "0,229,255", "255,46,151", "180,150,255"];
    let W = 0, H = 0, mx = 0, my = 0, tx = 0, ty = 0, next = 1500, rafId = 0;
    let stars: { x: number; y: number; z: number; t: number; k: string }[] = [];
    const shots: { x: number; y: number; vx: number; vy: number; l: number; w: number; c: string }[] = [];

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
          : (0.35 + 0.65 * Math.abs(Math.sin(t * 0.0015 * s.z + s.t))) * (0.35 + 0.65 * s.z);
        g.fillStyle = `rgba(${s.k},${a.toFixed(2)})`;
        const r = 0.4 + s.z * 1.3;
        g.fillRect(x, y, r, r);
        if (s.z > 0.93) {
          g.fillStyle = `rgba(${s.k},${(a * 0.18).toFixed(2)})`;
          g.beginPath();
          g.arc(x + r / 2, y + r / 2, 5, 0, 6.283);
          g.fill();
        }
      }
      for (let i = shots.length - 1; i >= 0; i--) {
        const m = shots[i];
        m.x += m.vx;
        m.y += m.vy;
        m.l--;
        const tail = 14;
        const tl = g.createLinearGradient(m.x, m.y, m.x - m.vx * tail, m.y - m.vy * tail);
        tl.addColorStop(0, "rgba(255,255,255,.95)");
        tl.addColorStop(0.25, `rgba(${m.c},.55)`);
        tl.addColorStop(1, `rgba(${m.c},0)`);
        g.strokeStyle = tl;
        g.lineWidth = m.w;
        g.lineCap = "round";
        g.beginPath();
        g.moveTo(m.x, m.y);
        g.lineTo(m.x - m.vx * tail, m.y - m.vy * tail);
        g.stroke();
        g.fillStyle = "rgba(255,255,255,.95)";
        g.beginPath();
        g.arc(m.x, m.y, m.w * 0.9, 0, 6.283);
        g.fill();
        if (m.l <= 0 || m.x < -250 || m.y > H + 250) shots.splice(i, 1);
      }
      if (!still && t > next) {
        const burst = Math.random() < 0.18; // now and then a small shower
        next = t + (burst ? 4500 : 600) + Math.random() * 1500;
        const palette = ["0,229,255", "255,46,151", "255,255,255", "180,150,255"];
        for (let k = 0; k < (burst ? 5 : 1); k++) {
          const sp = 8 + Math.random() * 8;
          shots.push({
            x: W * (0.25 + Math.random() * 0.95),
            y: -20 + Math.random() * H * 0.25,
            vx: -sp * 0.8,
            vy: sp * 0.6,
            l: 140,
            w: 1 + Math.random() * 1.4,
            c: palette[Math.floor(Math.random() * palette.length)],
          });
        }
      }
    };

    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      c.width = W * d;
      c.height = H * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.max(110, Math.min(700, Math.round((W * H) / 4500)));
      const L = Math.hypot(W, H), px = H / L, py = W / L;
      stars = Array.from({ length: n }, () => {
        let x = Math.random() * W, y = Math.random() * H;
        if (Math.random() < 0.4) {
          const u = Math.random();
          const p = (Math.random() + Math.random() + Math.random() - 1.5) * H * 0.2;
          x = W * u + px * p;
          y = H * (1 - u) + py * p;
        }
        return { x, y, z: Math.random() * 0.9 + 0.1, t: Math.random() * 6.28, k: cols[Math.floor(Math.random() * cols.length)] };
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

  // Keyboard: Ctrl+K, Escape, arrows, Enter, Tab trap in the pop-up
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openPalette();
        return;
      }
      if (e.key === "Escape") {
        if (modal) closeModal();
        if (palOpen) setPalOpen(false);
      }
      if (modal && e.key === "Tab") {
        const f = Array.from(document.querySelectorAll<HTMLElement>("#m-x, #m-v, #m-d, #m-a"));
        const k = f.indexOf(document.activeElement as HTMLElement);
        e.preventDefault();
        f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length]?.focus();
      }
      if (palOpen) {
        if (e.key === "Tab") e.preventDefault();
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setSel((s) => Math.min(s + 1, filteredCmds.length - 1));
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          setSel((s) => Math.max(s - 1, 0));
        } else if (e.key === "Enter" && filteredCmds[sel]) runCommand(filteredCmds[sel].href);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modal, palOpen, filteredCmds, sel]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const id = "RP-" + Math.floor(1000 + Math.random() * 9000);
    const priority = String(d.get("p") || "P2").slice(0, 2);
    const name = String(d.get("n") || "");
    const sub = encodeURIComponent(`[${priority}] Ticket ${id} from ${name}`);
    const body = encodeURIComponent(
      `${String(d.get("m") || "")}\n\nName: ${name}\nEmail: ${String(d.get("e") || "")}\nCompany: ${String(d.get("c") || "-")}`
    );
    setTicketMsg(`Ticket ${id} is ready. Your email app will open to send it.`);
    window.location.href = `mailto:revanthpalani1@gmail.com?subject=${sub}&body=${body}`;
  };

  const resetView = () => {
    setAnim(true);
    setFocusNode(null);
    setCam({ k: 1, x: 0, y: 0 });
  };
  const requestAccess = () => {
    const f = formRef.current;
    if (!f) return;
    (f.elements.namedItem("p") as HTMLSelectElement).value = "P2 Hiring conversation";
    const m = f.elements.namedItem("m") as HTMLTextAreaElement;
    if (!m.value) m.value = "Hi Revanth, please send me an access code for your resume (PDF). Role / company: ";
    f.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => m.focus({ preventScroll: true }), 450);
  };
  const previewResume = () =>
    openModal({
      t: "Resume preview",
      s: "Revanth P · Cloud Reliability Engineer @ Searce",
      p: "A one-minute summary. The full PDF is shared on request.",
      l: [
        "Cloud Reliability Engineer at Searce, Apr 2024 – Present",
        "~$24K–$25K a year saved on BigQuery storage, ~20% lower monthly cloud spend",
        "Guardrails and security hardening across 15+ client accounts (40+ GCP projects)",
        "Zero-downtime patching, DR drills, 100+ incidents a month at 100% SLA",
        "Seven certifications, including Professional Cloud Security Engineer and Architect",
        "B.E. Computer Science, VTU, CGPA 7.11",
      ],
      g: ["GCP", "AWS", "Security", "FinOps"],
    });
  const selectNode = (i: number) => {
    if (dragMoved.current) return;
    setAnim(true);
    setActiveNode(i);
    setFocusNode(i);
    setCam({ k: 1.5, x: L.cx - pos[i].x * 1.5, y: L.cy - pos[i].y * 1.5 });
  };
  const zoomBy = (f: number) => {
    setAnim(true);
    setCam((c) => {
      const k = Math.min(3, Math.max(0.6, c.k * f));
      const r = k / c.k;
      return { k, x: L.cx - (L.cx - c.x) * r, y: L.cy - (L.cy - c.y) * r };
    });
  };
  const onPanStart = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0 || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const sc = Math.min(rect.width / L.w, rect.height / L.h);
    const start = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y };
    dragMoved.current = false;
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - start.x;
      const dy = ev.clientY - start.y;
      if (!dragMoved.current && Math.hypot(dx, dy) > 4) {
        dragMoved.current = true;
        setAnim(false);
      }
      if (dragMoved.current) setCam((c) => ({ ...c, x: start.cx + dx / sc, y: start.cy + dy / sc }));
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      setTimeout(() => (dragMoved.current = false), 60);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };
  const certList = CERTS.filter((c) => certFilter === "All" || c.provider === certFilter);
  const openCert = (c: (typeof CERTS)[number]) =>
    openModal({
      t: c.name,
      s: `${c.provider} · ${c.year}`,
      p: c.about,
      g: [c.provider, c.year, "Verified on Credly"],
      href: CREDLY,
      hl: "Verify on Credly",
    });
  const relUp = focusNode === null ? [] : EDGES.filter(([, b]) => b === focusNode).map(([a]) => a);
  const relDown = focusNode === null ? [] : EDGES.filter(([a]) => a === focusNode).map(([, b]) => b);
  const currentNode = NODES[activeNode];
  const currentStory = STORY_STEPS[storyIdx];

  return (
    <>
      <div id="prog" ref={progRef} />
      <a className="skip" href="#main">Skip to content</a>
      <canvas id="sky" ref={skyRef} aria-hidden="true" />

      <header className="topnav">
        <div className="tn-in">
          <a
            href="#top"
            className="tn-brand"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <span className="dot" aria-hidden="true" />
            <span className="tn-name">Revanth P</span>
          </a>
          <nav className="tn-links" aria-label="Sections" ref={navRef}>
            {SECTIONS.map((x) => (
              <a
                key={x.id}
                href={`#${x.id}`}
                data-sec={x.id}
                className={activeSec === x.id ? "on" : ""}
                aria-current={activeSec === x.id ? "true" : undefined}
                onClick={(e) => {
                  if (x.id === "top") {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
              >
                {x.label}
              </a>
            ))}
          </nav>
          <div className="tn-act">
            <button className="btn tn-k" id="open-pal" aria-label="Open command menu" onClick={openPalette}>
              <kbd>Ctrl K</kbd>
            </button>
            <a className="btn hot" href="#ticket">Open a ticket</a>
          </div>
        </div>
      </header>

      <div className="wrap">
        <main id="main">
          <section className="banner" aria-labelledby="hero-name">
            <h1 id="hero-name">REVANTH P</h1>
            <p className="role-line">
              <span className="rl-text">Cloud Reliability Engineer @ Searce · 2.7 Years</span>
              <span className="stk">GCP</span>
              <span className="stk aws">AWS</span>
            </p>
            <TypeCycle lines={PILLARS} />
            <SocialLinks className="hsoc" />
            <div className="cta">
              <a className="btn hot" href="#projects">See my projects</a>
            </div>
          </section>

          <section className="hero rv" id="top">
            <div className="card me">
              {/* PROFILE PHOTO: drop your image at public/images/profile.jpg (square, 400x400 or larger). */}
              <div className="photo">
                {photoSrc ? (
                  <span className="pi">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photoSrc} alt="Revanth P" />
                  </span>
                ) : (
                  <div className="ph" aria-hidden="true">RP</div>
                )}
              </div>
              <div className="nm">Revanth P</div>
              <p className="role">
                Cloud Reliability Engineer at Searce. I keep client cloud environments secure, stable and cheaper to run.
              </p>
              <ul className="tags">
                <li>GCP</li><li>AWS</li><li>Security</li><li>FinOps</li><li>Python</li>
              </ul>
              <div className="open"><span className="dot" />Open to new opportunities</div>
            </div>
            <div className="card tp">
              <div className="tp-h">
                <span className="dot" aria-hidden="true" />
                <span className="mono">TELEMETRY SNAPSHOT · PRODUCTION CLOUD</span>
                <span className="mono tp-r">LIVE</span>
              </div>
              <div className="metrics" id="metrics">
                {METRICS.map((m, i) => (
                  <div
                    className="m"
                    key={m.label}
                    style={{ "--i": i } as React.CSSProperties}
                    onMouseMove={(e) => tiltMove(e, 10)}
                    onMouseLeave={tiltReset}
                  >
                    <b data-to={m.to ?? ""} data-suf={m.suf ?? ""}>{m.text ?? 0}</b>
                    <span>{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="marq" aria-hidden="true">
            <div className="mtrack">
              {[...TECH, ...TECH].map((t, i) => <span key={i}>{t}</span>)}
            </div>
          </div>

          <h2 className="rv">What I run, click a node</h2>
          <section className="map rv" id="map">
            <div className="chips" role="group" aria-label="Skill areas">
              {NODES.map((n, i) => (
                <button key={n.name} className="chip" onClick={() => openNode(i)}>{n.name}</button>
              ))}
            </div>

            <div className="card gcard">
              <svg
                ref={svgRef}
                viewBox={`0 0 ${L.w} ${L.h}`}
                id="svg"
                role="group"
                aria-label="Skills map. Select a node to inspect its dependencies."
                onPointerDown={onPanStart}
              >
                <g className={`cam${anim ? "" : " live"}`} style={{ transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.k})` }}>
                  {NODES.map((n, i) => (
                    <line
                      key={`s-${n.name}`}
                      x1={L.cx}
                      y1={L.cy}
                      x2={pos[i].x}
                      y2={pos[i].y}
                      stroke="rgba(0,229,255,.16)"
                      strokeWidth="1"
                      strokeDasharray="3 6"
                      style={{ opacity: focusNode !== null ? 0.3 : 1, transition: "opacity .3s" }}
                    />
                  ))}
                  {EDGES.map(([a, b], k) => {
                    const hl = focusNode !== null && (a === focusNode || b === focusNode);
                    const d = `M${pos[a].x} ${pos[a].y} L${pos[b].x} ${pos[b].y}`;
                    return (
                      <g key={`e-${k}`} style={{ opacity: focusNode !== null && !hl ? 0.12 : 1, transition: "opacity .3s" }}>
                        <path
                          d={d}
                          fill="none"
                          stroke={hl ? "#FF2E97" : "rgba(0,229,255,.4)"}
                          strokeWidth={hl ? 2.5 : 1.5}
                          style={{ filter: hl ? "drop-shadow(0 0 5px #FF2E97)" : undefined }}
                        />
                        {!reduce && (
                          <circle r={hl ? 4 : 3.2} fill={hl ? "#FF2E97" : "#00E5FF"}>
                            <animateMotion dur={`${hl ? 1.4 : 2.2 + (k % 3) * 0.5}s`} begin={`${k * 0.35}s`} repeatCount="indefinite" path={d} />
                          </circle>
                        )}
                      </g>
                    );
                  })}
                  <g
                    className="hub"
                    role="button"
                    tabIndex={0}
                    aria-label="Reset view"
                    onClick={() => {
                      if (!dragMoved.current) resetView();
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        resetView();
                      }
                    }}
                  >
                    <circle className="hubring" cx={L.cx} cy={L.cy} r="44" fill="none" stroke="#FF2E97" strokeWidth="1.5" style={{ pointerEvents: "none" }} />
                    <circle cx={L.cx} cy={L.cy} r="44" fill="#07070f" stroke="#FF2E97" strokeWidth="2" style={{ filter: "drop-shadow(0 0 12px #FF2E97)" }} />
                    <text x={L.cx} y={L.cy + 6} textAnchor="middle" fill="#EDEDFF" fontWeight="700" fontSize="17" fontFamily="var(--font-chakra), sans-serif" style={{ pointerEvents: "none" }}>Revanth</text>
                  </g>
                  {NODES.map((n, i) => {
                    const rel = focusNode !== null && (i === focusNode || relUp.includes(i) || relDown.includes(i));
                    const on = focusNode === i;
                    const w = Math.round(n.name.length * (tall ? 6.9 : 7.4)) + 46;
                    const h = 36;
                    const x0 = pos[i].x - w / 2;
                    const y0 = pos[i].y - h / 2;
                    return (
                      <g
                        key={n.name}
                        className="node"
                        style={{ opacity: focusNode !== null && !rel ? 0.22 : 1, transition: "opacity .3s", cursor: "pointer" }}
                        tabIndex={0}
                        role="button"
                        aria-label={n.name}
                        aria-pressed={on}
                        onClick={() => selectNode(i)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            selectNode(i);
                          }
                        }}
                      >
                        <rect
                          x={x0}
                          y={y0}
                          width={w}
                          height={h}
                          rx="10"
                          fill="#0b0d1a"
                          stroke={on ? "#FF2E97" : rel ? "#00E5FF" : "#3a3070"}
                          strokeWidth="1.5"
                          style={{ filter: on ? "drop-shadow(0 0 8px #FF2E97)" : rel ? "drop-shadow(0 0 7px #00E5FF)" : undefined }}
                        />
                        <circle cx={x0 + 14} cy={pos[i].y} r="3.5" fill={CAT[n.name][1]} />
                        <text
                          x={x0 + 26}
                          y={pos[i].y + 4.5}
                          fill="#EDEDFF"
                          fontSize={tall ? 12 : 13}
                          fontWeight="700"
                          fontFamily="var(--font-chakra), sans-serif"
                          style={{ pointerEvents: "none" }}
                        >
                          {n.name}
                        </text>
                      </g>
                    );
                  })}
                </g>
              </svg>
              <div className="zc" role="group" aria-label="Graph zoom controls">
                <button onClick={() => zoomBy(1.25)} aria-label="Zoom in">+</button>
                <button onClick={() => zoomBy(0.8)} aria-label="Zoom out">−</button>
                <button onClick={resetView} aria-label="Reset view">⟲</button>
              </div>
              <p className="zh mono">drag to pan · Ctrl + scroll to zoom · tap the core to reset</p>
            </div>

            <div className="card detail" aria-live="polite">
              {focusNode === null ? (
                <div>
                  <h3>System map</h3>
                  <div className="mono" style={{ color: "var(--blue)", fontSize: ".85rem" }}>7 nodes · 7 live links</div>
                  <p className="hint" style={{ marginTop: 10 }}>Pick a node to trace what feeds it and what it feeds.</p>
                  <ul className="legend">
                    {NODES.map((n, i) => (
                      <li key={n.name}>
                        <button onClick={() => selectNode(i)}>
                          <i style={{ background: CAT[n.name][1] }} aria-hidden="true" />
                          <b>{n.name}</b>
                          <span>{n.sub}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="drawer" key={focusNode}>
                  <div className="tel-h">
                    <h3>{currentNode.name}</h3>
                    <span className="mono on-ok">● ACTIVE</span>
                  </div>
                  <div className="mono" style={{ color: "var(--blue)", fontSize: ".85rem" }}>{currentNode.sub}</div>
                  <dl className="tel">
                    <div><dt>impact</dt><dd>{NODE_META[currentNode.name]}</dd></div>
                    <div><dt>upstream</dt><dd>{relUp.map((i) => NODES[i].name).join(", ") || "none (source)"}</dd></div>
                    <div><dt>downstream</dt><dd>{relDown.map((i) => NODES[i].name).join(", ") || "none (outcome)"}</dd></div>
                    <div><dt>stack</dt><dd>{currentNode.tags.join(" · ")}</dd></div>
                  </dl>
                  <ul>{currentNode.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                  <div className="tel-a">
                    <button className="btn" onClick={() => openNode(activeNode)}>Full summary</button>
                    <button className="btn" onClick={resetView}>Reset view</button>
                  </div>
                </div>
              )}
            </div>
          </section>

          <h2 className="rv">My journey, keep scrolling</h2>
          <section className="story" id="story" ref={storyRef}>
            <ul className="sr">
              {STORY_STEPS.map((s) => <li key={s.year}>{s.year}: {s.title}. {s.body}</li>)}
            </ul>
            <div className="stick" aria-hidden="true">
              <div className={`scene card${storySw ? " sw" : ""}`}>
                <div className="yr mono">{currentStory.year}</div>
                <h3>{currentStory.title}</h3>
                <p>{currentStory.body}</p>
                <div className="rail"><i ref={storyBarRef} /></div>
                <div className="steps">
                  {STORY_STEPS.map((s, j) => (
                    <span key={s.year} className={j <= storyIdx ? "on" : ""}>{s.year.slice(0, 4)}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <h2 className="rv" id="experience">Experience</h2>
          <section className="card rv xp">
            <div className="xph">
              <div><strong>Cloud Reliability Engineer</strong><span>Associate POD Engineer, L1 → L2</span></div>
              <div className="mono" style={{ color: "var(--blue)" }}>Searce · Apr 2024 – Present</div>
            </div>
            <ul>{EXPERIENCE.map(([b, r]) => <li key={b}><b>{b}</b>{r}</li>)}</ul>
          </section>
          <section className="card rv xp" style={{ marginTop: 14 }}>
            <div className="xph" style={{ marginBottom: 0 }}>
              <div>
                <strong>Rajiv Gandhi Institute of Technology, Bengaluru</strong>
                <span>B.E. Computer Science and Engineering, Visvesvaraya Technological University</span>
              </div>
              <div className="mono" style={{ color: "var(--blue)" }}>2019 – 2023 · CGPA 7.11</div>
            </div>
          </section>

          <h2 className="rv">Certifications</h2>
          <div className="rv" id="certs">
            <div className="cfilter" role="group" aria-label="Filter certifications">
              {["All", "Google Cloud", "Anthropic", "AWS"].map((f) => (
                <button
                  key={f}
                  className={`chip${certFilter === f ? " on" : ""}`}
                  aria-pressed={certFilter === f}
                  onClick={() => setCertFilter(f)}
                >
                  {f}
                  {f !== "All" && <span className="mono"> {CERTS.filter((c) => c.provider === f).length}</span>}
                </button>
              ))}
            </div>
            {ring && !tall && certList.length >= 3 ? (
              <CertCarousel key={certFilter} items={certList} onOpen={openCert} />
            ) : (
              <div className={tall ? "cscroll" : "cgrid"}>
                {certList.map((c) => (
                  <CertCard key={c.name} c={c} onOpen={() => openCert(c)} />
                ))}
              </div>
            )}
          </div>

          <h2 className="rv" id="projects">Projects</h2>
          <div className="projects rv" id="proj">
            {PROJECTS.map((p) => (
              <ProjectCard
                key={p.title}
                p={p}
                onOpen={() => openModal({ t: p.title, s: p.when, p: p.desc, g: p.stack.split(" · "), arch: ARCH[p.title] })}
              />
            ))}
          </div>

          <h2 className="rv" id="ticket">Open a ticket</h2>
          <div className="tkrow rv">
            <section className="card tk">
              <form id="f" ref={formRef} onSubmit={handleSubmit}>
                <label>Your name<input name="n" required autoComplete="name" /></label>
                <label>Your email<input name="e" type="email" required autoComplete="email" /></label>
                <label>
                  Priority
                  <select name="p" defaultValue="P2 Hiring conversation">
                    <option>P3 General question</option>
                    <option>P2 Hiring conversation</option>
                    <option>P1 Urgent opportunity</option>
                  </select>
                </label>
                <label>Company<input name="c" autoComplete="organization" /></label>
                <label className="full">Message<textarea name="m" rows={3} required /></label>
                <div className="full">
                  <button className="btn hot" type="submit">Submit ticket</button>{" "}
                  {ticketMsg && <span id="ok" role="status" style={{ display: "inline" }}>{ticketMsg}</span>}
                </div>
              </form>
            </section>
            <aside className="card rs">
              <div className="rs-h">
                <span className="rs-ic mono" aria-hidden="true">PDF</span>
                <div>
                  <strong>Resume</strong>
                  <span className="mono">1 page · gated</span>
                </div>
              </div>
              <p>Shared on request, so I know who is reading it. Preview the summary, or ask for a personal access code.</p>
              <div className="rs-a">
                <button className="btn" onClick={previewResume}>Preview</button>
                <button className="btn hot" onClick={() => setShowReq((v) => !v)} aria-expanded={showReq}>Request Access</button>
              </div>
              {showReq && (
                <form className="rs-code rs-req" onSubmit={sendRequest}>
                  <input name="rn" placeholder="Your name" required autoComplete="name" aria-label="Your name" />
                  <input name="re" type="email" placeholder="Your email" required autoComplete="email" aria-label="Your email" />
                  <input name="rc" placeholder="Company (optional)" autoComplete="organization" aria-label="Company" />
                  <button className="btn hot" type="submit" disabled={reqBusy}>{reqBusy ? "Sending…" : "Send request"}</button>
                  {reqMsg && <p className="rs-msg" role="status">{reqMsg}</p>}
                </form>
              )}
              <button className="rs-link" onClick={() => setShowCode((v) => !v)} aria-expanded={showCode}>
                Already have an access code?
              </button>
              {showCode && (
                <form
                  className="rs-code"
                  onSubmit={(e) => {
                    e.preventDefault();
                    getResume("view");
                  }}
                >
                  <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Access code" aria-label="Resume access code" autoComplete="off" required />
                  <button className="btn hot" type="submit" disabled={dlBusy}>{dlBusy ? "Checking…" : "View"}</button>
                  <button className="btn" type="button" disabled={dlBusy || !code} onClick={() => getResume("download")}>Download</button>
                  {dlMsg && <p className="rs-msg" role="status">{dlMsg}</p>}
                </form>
              )}
            </aside>
          </div>
          <SocialLinks className="links soc-row rv" />
        </main>

        <footer>© 2026 Revanth P · Designed and built by me · <a href="mailto:revanthpalani1@gmail.com">revanthpalani1@gmail.com</a></footer>
      </div>

      <div
        id="mod"
        className={modal ? "show" : ""}
        role="dialog"
        aria-modal="true"
        aria-labelledby="m-t"
        onClick={(e) => {
          if ((e.target as HTMLElement).id === "mod") closeModal();
        }}
      >
        <div className={`mbox${modal?.arch || modal?.pdf ? " wide" : ""}`}>
          <button className="x" id="m-x" ref={closeBtnRef} aria-label="Close" onClick={closeModal}>✕</button>
          <h3 id="m-t">{modal?.t}</h3>
          <div id="m-s" className="mono" style={{ color: "var(--blue)", fontSize: ".85rem", marginTop: 4 }}>{modal?.s}</div>
          <p id="m-p" style={{ color: "var(--mute)" }}>{modal?.p}</p>
          <div id="m-g">{modal?.g?.map((tag) => <span key={tag}>{tag}</span>)}</div>
          {modal?.arch && (
            <div className="bp-wrap">
              <h4>ARCHITECTURE BLUEPRINT</h4>
              <Blueprint nodes={modal.arch} />
            </div>
          )}
          <ul id="m-l" style={{ color: "var(--mute)", paddingLeft: 18 }}>
            {modal?.l?.map((item) => <li key={item}>{item}</li>)}
          </ul>
          {modal?.pdf && <iframe className="pdf" src={modal.pdf} title="Resume" />}
          {modal?.onDownload && (
            <button className="btn" id="m-d" onClick={modal.onDownload} style={{ marginRight: 10 }}>Download PDF</button>
          )}
          {modal?.href && (
            <a className="btn" id="m-v" href={modal.href} target="_blank" rel="noreferrer" style={{ marginRight: 10 }}>
              {modal.hl ?? "Open link"}
            </a>
          )}
          <a className="btn hot" href="#ticket" id="m-a" onClick={closeModal}>Ask me about this</a>
        </div>
      </div>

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
                <span className="mono" style={{ color: "var(--mute)" }}>{a.href.startsWith("#") ? "go" : "open"}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

    </>
  );
}