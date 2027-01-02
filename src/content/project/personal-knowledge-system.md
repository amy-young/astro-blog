---
layout: ../../layouts/project.astro
title: Personal Knowledge System
description: A living AI orchestration layer that spans work, ventures, and life, built to compound over time and free up the work that actually matters.
status: active
category: personal
startDate: "2024"
tags: ["Claude Code", "AI Agents", "Obsidian", "n8n", "Postgres", "Self-hosted"]
heroImage: /assets/images/projects/pka-system-hero-v4.webp
hook: ["One memory.", "Every agent draws on it."]
showHeroInArticle: false
headerImage:
  src: /assets/images/projects/pka-system-header-v1.webp
  alt: "Personal Knowledge System. One memory. Every agent draws on it. Beside the title, an AI memory hub linked to JobSleuth, Software Factory, VPS Lab and YouTube Capture, with an Agents node drawing on it."
  width: 1600
  height: 582
  mobileSrc: /assets/images/projects/pka-system-header-mobile-v1.webp
  mobileWidth: 1122
  mobileHeight: 1402
---

This is the system I built to replace the team I used to assemble by hand. It spans three contexts, work, ventures, and life, and it runs on one architecture: capture everything, process it, store it in one place, synthesize it into something readable, and retrieve it at the lowest cost that answers the question. The map below is that architecture, current as of the last verified date at the bottom.

<figure class="pka-hero-figure">
  <a href="/assets/images/pka-system-map.webp" target="_blank" rel="noopener" aria-label="Open the full-size system map">
  <img src="/assets/images/pka-system-map.webp" loading="lazy" width="1600" height="900" alt="Personal Knowledge Assistant system map, running left to right through five numbered stages. Capture: Wispr Flow meetings synced through Obsidian, Drive _INBOX drops, YouTube playlists, the Telegram bot Kip, /venture-research, scratch-today.md and capture_thought. Process: the n8n pipeline, digest mining, /ingest, /panning-for-gold and vault import. Store: three knowledge folders (work, ventures, life) over a Postgres brain running OpenBrain and pgvector, holding facts and entities, relationships, embeddings, full text and metadata. Synthesize: entity extraction, the wiki compiler, content briefs and 122 compiled entity pages. Retrieve: pka_retrieve.py manifest search at zero tokens, MEMORY.md, semantic search via MCP, and hot.md, feeding three contexts: work, ventures and life. Below, an infrastructure strip covers the local Windows workstation running Claude Code, the Hostinger VPS running Docker, Caddy, Postgres, n8n, Vikunja, KaraKeep, Twenty and amyyoung.me, and scheduled routines in Anthropic's cloud, plus a retrieval ladder that escalates from hot.md through manifest search to semantic search and entity pages. A feedback loop runs from retrieval back to the brain."></a>
  <figcaption>
    The whole system on one page, last verified Oct 21, 2026. Source of truth is <code>PKA-ARCHITECTURE.md</code>.
  </figcaption>
</figure>

<style>
  /* Rewritten 2026-08-17 off Tailwind utility classes onto plain CSS -- same diagram and
     same fix as src/content/post/the-system-that-knows-you.md; see that file's comment
     for the full explanation. No dark: variants reintroduced -- the site is light-only. */
  .pka-diagram { font-family: "Roboto", sans-serif; margin: 40px 0; }
  .pka-diagram .hidden { display: none; }
  .pka-context-label {
    font-size: .625rem; font-weight: 600; letter-spacing: .18em; text-transform: uppercase;
    color: #a3a3a3; text-align: center; margin-bottom: 16px;
  }
  .pka-context-row { display: flex; gap: 12px; justify-content: center; margin-bottom: 8px; }
  .pka-node {
    cursor: pointer; flex: 1; max-width: 168px; padding: 16px; border-radius: 12px;
    border: 1px solid #ddd6fe; background: #fff; text-align: left; font: inherit;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }
  .pka-node[data-context="ventures"] { border-color: #fde68a; }
  .pka-node[data-context="life"] { border-color: #a7f3d0; }
  .pka-node:hover { transform: translateY(-2px); }
  .pka-node.selected { box-shadow: 0 0 0 2px rgb(139 92 246); transform: translateY(-2px); }
  .pka-node-eyebrow { font-size: .625rem; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; color: rgb(167 139 250); margin-bottom: 4px; }
  .pka-node[data-context="ventures"] .pka-node-eyebrow { color: rgb(251 191 36); }
  .pka-node[data-context="life"] .pka-node-eyebrow { color: rgb(52 211 153); }
  .pka-node-title { font-size: .875rem; font-weight: 600; color: #262626; }
  .pka-node-sub { font-size: .6875rem; color: #737373; margin-top: 4px; }
  .pka-connector-wrap { display: flex; justify-content: center; }
  .pka-connector { width: 100%; max-width: 540px; height: 32px; overflow: visible; }
  .pka-connector line { stroke-dasharray: 4 3; animation: dash 20s linear infinite; }
  @keyframes dash { to { stroke-dashoffset: -100; } }
  .pka-orch-row { display: flex; justify-content: center; }
  .pka-orch-node { padding: 16px 28px; border-radius: 12px; background: #171717; border: 1px solid #262626; text-align: center; }
  .pka-orch-eyebrow { font-size: .625rem; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; color: #a3a3a3; margin-bottom: 4px; }
  .pka-orch-title { font-size: 1rem; font-weight: 700; color: #fff; }
  .pka-orch-sub { font-size: .6875rem; color: #a3a3a3; margin-top: 2px; }
  .pka-tool-row { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
  .pka-tool-pill { padding: 6px 12px; font-size: .6875rem; font-weight: 500; border-radius: 999px; border: 1px solid #e5e5e5; background: #fff; color: #525252; }
  .pka-detail {
    margin-top: 24px; border-radius: 12px; border: 1px dashed #e5e5e5; background: #fafafa;
    padding: 16px; font-size: .875rem; color: #525252; transition: opacity 0.2s ease, max-height 0.3s ease;
  }
  .pka-detail-label { font-weight: 600; color: #262626; }
</style>

<div class="pka-diagram">

  <!-- Context row -->
  <p class="pka-context-label">Three contexts, one orchestration layer</p>
  <div class="pka-context-row">
    <button class="pka-node" data-context="work" onclick="selectContext(this)">
      <div class="pka-node-eyebrow">Work</div>
      <div class="pka-node-title">NACC · UW</div>
      <div class="pka-node-sub">Research, comms, directory</div>
    </button>
    <button class="pka-node" data-context="ventures" onclick="selectContext(this)">
      <div class="pka-node-eyebrow">Ventures</div>
      <div class="pka-node-title">Side projects</div>
      <div class="pka-node-sub">Apps, sites, content engine</div>
    </button>
    <button class="pka-node" data-context="life" onclick="selectContext(this)">
      <div class="pka-node-eyebrow">Life</div>
      <div class="pka-node-title">Personal</div>
      <div class="pka-node-sub">Family, finances, health</div>
    </button>
  </div>

  <!-- Connectors down to center -->
  <div class="pka-connector-wrap">
    <svg class="pka-connector" viewBox="0 0 540 32" fill="none">
      <line x1="90" y1="0" x2="270" y2="32" stroke="rgb(167 139 250)" stroke-width="1.5"/>
      <line x1="270" y1="0" x2="270" y2="32" stroke="rgb(251 191 36)" stroke-width="1.5"/>
      <line x1="450" y1="0" x2="270" y2="32" stroke="rgb(52 211 153)" stroke-width="1.5"/>
    </svg>
  </div>

  <!-- Central orchestration node -->
  <div class="pka-orch-row">
    <div class="pka-orch-node">
      <div class="pka-orch-eyebrow">Orchestration layer</div>
      <div class="pka-orch-title">Claude Code + PKA System</div>
      <div class="pka-orch-sub">SOUL.md · MEMORY.md · hot.md · thread files · skills</div>
    </div>
  </div>

  <!-- Connectors down to tools -->
  <div class="pka-connector-wrap">
    <svg class="pka-connector" viewBox="0 0 540 32" fill="none">
      <line x1="270" y1="0" x2="90" y2="32" stroke="rgb(163 163 163)" stroke-width="1.5"/>
      <line x1="270" y1="0" x2="190" y2="32" stroke="rgb(163 163 163)" stroke-width="1.5"/>
      <line x1="270" y1="0" x2="270" y2="32" stroke="rgb(163 163 163)" stroke-width="1.5"/>
      <line x1="270" y1="0" x2="350" y2="32" stroke="rgb(163 163 163)" stroke-width="1.5"/>
      <line x1="270" y1="0" x2="450" y2="32" stroke="rgb(163 163 163)" stroke-width="1.5"/>
    </svg>
  </div>

  <!-- Tool row -->
  <div class="pka-tool-row">
    <span class="pka-tool-pill">OpenBrain (Postgres)</span>
    <span class="pka-tool-pill">n8n Automation</span>
    <span class="pka-tool-pill">Vikunja Tasks</span>
    <span class="pka-tool-pill">Obsidian</span>
    <span class="pka-tool-pill">Asana</span>
    <span class="pka-tool-pill">Google Workspace</span>
    <span class="pka-tool-pill">Wispr Flow</span>
    <span class="pka-tool-pill">Kip (Telegram)</span>
  </div>

  <!-- Context detail panel -->
  <div id="pka-detail" class="pka-detail hidden">
    <div id="pka-detail-content"></div>
  </div>

</div>

<script>
const contextDetails = {
  work: {
    label: "Work — NACC / University of Washington",
    detail: "Day job context: NACC directory, REDCap, NEXT platform, website redesign, communications. It runs from its own repo on my work account, and it never reads personal material. Asana tracks tasks; thread files track every active project. Morning brief pulls calendar and due tasks each day."
  },
  ventures: {
    label: "Ventures — Side Projects",
    detail: "Alz researcher site, memory care directory, women's sports blog, an AI training program, this portfolio, and more. Each gets its own thread file. The content engine and marketing skills stack live here."
  },
  life: {
    label: "Life — Personal",
    detail: "Finances (Firefly III + PrivateZone), health, family, personal goals. Sensitive data stays local in D:\\PrivateZone. Bridge scripts post sanitized tasks to Vikunja for daily routing."
  }
};

function selectContext(el) {
  document.querySelectorAll('.pka-node').forEach(n => n.classList.remove('selected'));
  el.classList.add('selected');
  const ctx = el.dataset.context;
  const detail = contextDetails[ctx];
  const panel = document.getElementById('pka-detail');
  const content = document.getElementById('pka-detail-content');
  content.innerHTML = '<span class="pka-detail-label">' + detail.label + '</span><br/>' + detail.detail;
  panel.classList.remove('hidden');
}
</script>

---

## What it actually is

My PKA (Personal Knowledge Assistant) system is a model-agnostic AI orchestration layer that spans three contexts: my day job at the University of Washington, the personal ventures I'm actively building, and my personal life. It's not a note-taking app or a task manager. It's a system that knows who I am, what I'm working on, and what I need, and acts on that knowledge across every session.

I think of it as a **life operating system**: not a product you finish, but infrastructure you build over time. It is, by design, never complete. The longer I invest in it, the better it gets.

---

## How it's structured

The system has three contexts, work, ventures, and life, each with its own routing file, index, and thread files for active projects. Ventures and life share one repo, and a master routing layer at its root directs each session to the right context. Work has its own repo: the personal side can read it for cross-context routines like the morning brief, and it never reads back.

Key files loaded at the start of every session:

- `SOUL.md`: my personality, working style, and rules for how the AI should show up
- `USER.md`: who I am, my background, how I work best
- `hot.md`: what's most urgent right now
- `MEMORY.md`: a curated index of key decisions and lessons across all past sessions. A startup check flags entries that are due for review, so a stale one doesn't get treated as current

The AI never loads everything, just what's relevant to the current task.

---

## Explore the architecture

The map above is the whole system on one page. These three go deeper, and unlike the map they are generated from typed source and machine-checked before they ship, not drawn by hand. Each opens as its own page: press <kbd>?</kbd> for a guide to what you are looking at, <kbd>/</kbd> to find a component, <kbd>P</kbd> to play a short guided tour, and <kbd>F</kbd> for full screen.

<div class="sysmap-grid">
  <a class="sysmap-card" href="/system-map/01-knowledge-flow.html?theme=light" target="_blank" rel="noopener">
    <span class="sysmap-num">01</span>
    <strong>Knowledge flow</strong>
    <span>Capture through synthesis to retrieval. How a voice note, a dropped PDF, or a meeting ends up as something answerable at zero tokens.</span>
  </a>
  <a class="sysmap-card" href="/system-map/02-infrastructure.html?theme=light" target="_blank" rel="noopener">
    <span class="sysmap-num">02</span>
    <strong>What runs where</strong>
    <span>One laptop, one VPS, and the work that happens unattended. Includes what is deliberately kept off the network.</span>
  </a>
  <a class="sysmap-card" href="/system-map/03-session-lifecycle.html?theme=light" target="_blank" rel="noopener">
    <span class="sysmap-num">03</span>
    <strong>Anatomy of a session</strong>
    <span>What is already loaded before the first prompt is typed, and the single lane that actually needs a model.</span>
  </a>
</div>

<style>
  /* Cards linking out to the generated Archify diagrams in /public/system-map/.
     Plain CSS and no dark: variants, same as the .pka-diagram block above -- the site
     is light-only, and the diagrams are linked with ?theme=light so they match it
     rather than following the visitor's OS preference. Palette borrowed from
     .pka-node (violet #ddd6fe border, rgb(139 92 246) accent). */
  .sysmap-grid {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 16px; margin: 32px 0;
  }
  /* Scoped under .article-body: the prose link rule (home.css ~1268) is 0,2,0 and would
     otherwise paint these cards accent-coloured, bold AND underlined, since text-decoration
     inherits from the anchor down into the strong and span. */
  .article-body .sysmap-card {
    display: flex; flex-direction: column; gap: 6px;
    padding: 20px; border: 1px solid #ddd6fe; border-radius: 12px;
    background: #fff; text-decoration: none; color: inherit; font-weight: 400;
    transition: transform .15s ease, box-shadow .15s ease, border-color .15s ease;
  }
  .article-body .sysmap-card:hover {
    transform: translateY(-2px); border-color: rgb(139 92 246); color: inherit;
    box-shadow: 0 6px 20px rgb(139 92 246 / .12);
  }
  .article-body .sysmap-card strong,
  .article-body .sysmap-card span { text-decoration: none; }
  .sysmap-num {
    font-size: .625rem; font-weight: 600; letter-spacing: .18em;
    text-transform: uppercase; color: rgb(139 92 246);
  }
  .article-body .sysmap-card strong { font-size: 1.05rem; line-height: 1.3; font-weight: 700; }
  .article-body .sysmap-card span:last-child { font-size: .9rem; line-height: 1.5; color: #525252; }
  /* No kbd styling existed site-wide; these were rendering as bare characters mid-sentence. */
  .article-body kbd {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: .8em;
    padding: 1px 6px; border: 1px solid #ddd6fe; border-bottom-width: 2px;
    border-radius: 5px; background: #faf9ff; color: #4c1d95; white-space: nowrap;
  }
</style>

---

## The tooling

| Tool | Role |
|------|------|
| Claude Code | Primary orchestration layer, running 80+ custom skills I built myself, plus outside skill libraries I vet with my own audit process before anything gets installed. |
| Wispr Flow | Voice-first daily input, and meeting capture. Meeting notes sync into Obsidian, where the PKA picks them up and routes them. |
| Kip (Telegram bot) | Voice-note capture on the go. A quick message to Kip gets transcribed and dropped into a daily scratch file, which the morning brief and end-of-day routine both pick up and route from. |
| Obsidian | Meeting notes, daily notes, and a visual mirror of the PKA system. The graph view makes connections across your knowledge visible in a way nothing else does. |
| OpenBrain (Postgres) | Persistent storage for everything worth remembering: the knowledge base that grows with every session. |
| Wiki layer | Synthesizes captured knowledge into interconnected reference pages, turning raw inputs into something you can actually navigate and read, like a personal encyclopedia that builds itself. |
| Vikunja | Self-hosted task management |
| Asana | Institutional task management |
| Google Workspace | Calendar, Gmail, Drive |
| Firecrawl | Web research and content ingestion |
| n8n | Automation workflows |
| YouTube | A primary learning source. I organize videos into playlists by topic, and a [watcher](/project/youtube-capture-pipeline) picks up each new save, pulls the transcript, mines it into a daily digest, and files anything worth keeping into my knowledge base. |

---

## Model-agnostic by design

One of the most important architectural decisions I made early on: **don't build yourself into a single model.**

Different LLMs have genuine strengths. I use Claude Code for the majority of my work, but I still reach for ChatGPT and Codex for specific workflows where they shine. Because I work in VS Code, I can use extensions to bring different models into the same environment without changing my workflow.

I also manage my tokens deliberately. I maintain subscriptions to both Claude and ChatGPT, work and personal accounts for each, and I route work accordingly:

- **Claude Desktop (work account)**: connected to a separate work repo, so work activities run on work tokens rather than my own, and work sessions never see personal material.
- **Claude Code (personal account)**: for personal ventures, app builds, and system development.
- **ChatGPT / Codex**: for specific workflows where those models have an edge.

This sounds like overhead, but in practice it's straightforward. The goal is simply to maximize the tokens I have available and route work to the right account. I tend to gravitate toward the VS Code environment for most things, personal and work alike, but working with a colleague recently pushed me to explore the Claude Desktop app more seriously, both as a way to make better use of my work tokens and because it genuinely has great features. There's something to be said for running your morning brief in a well-designed UI rather than a terminal. It's a different mode, and sometimes that's exactly what you need.

---

This is the architecture. It's less interesting than where it came from and what it's actually like to run one, and that's a different kind of piece: [The system that knows you](/post/the-system-that-knows-you) covers the community this was built on top of, the flywheel that makes it compound, and what it takes to start your own.
