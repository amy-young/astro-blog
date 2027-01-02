---
layout: ../../layouts/project.astro
title: JobSleuth
description: A job-search app on your own computer. It finds jobs, scores each against your background, and drafts a CV and cover letter for the ones you pick. You apply.
status: beta
category: personal
startDate: "2026"
tags: ["Bun", "React", "TypeScript", "Claude Code", "Software factory"]
heroImage: /assets/images/projects/jobsleuth-hero-v1.webp
---

## What it is

JobSleuth runs a job search from screens and buttons, instead of a spreadsheet and a chat window. It's the first app my [software factory](/post/i-built-a-software-factory-but-i-run-it-like-a-kitchen) built. I started it for a very targeted kind of search, roles in the life sciences that call for specialized skills, where finding a good match takes a lot of sorting and sifting. I wanted a tool that did the sifting, for my team and for me. A colleague has installed a copy.

Everything runs on your own computer, through your own Claude account. Two folders do the work: the app you open in your browser, and a job-search folder that holds your profile, your documents and your results.

## How a search runs

1. **Find jobs.** Type a job title or field, or leave it blank, and press Start. Claude Code searches the job boards and stores what it finds.
2. **Score jobs.** New jobs are scored against your profile a batch at a time, and the button says how many it scores next. Every match shows why it scored the way it did: fit, pay against your own three targets, location.
3. **Add a job.** Found a posting yourself? Paste the link, and it's scored like the rest.
4. **Review fit and draft.** On a match you want, JobSleuth first checks the fit and asks: Draft it, or Not this one. Draft it builds a tailored CV and cover letter as PDFs, ready for you to read and send yourself.

The screens are Overview, Job matches, Applications, Research and Reports, all built from one snapshot of your job-search folder.

## How it fits together

<div class="jsl-flow" role="img" aria-label="How a run works. You press a button in JobSleuth, in your browser on your own computer. The JobSleuth server checks the run against its rules, then starts Claude Code, signed in to your own Claude account, in your job-search folder. Claude Code runs the job-search tools. When it wants to do something, you see an Allow or Deny card, and some actions are never allowed. When the run ends, the exporter writes a fresh snapshot of the folder, and the screens update: Job matches, Applications, Research and Reports.">
  <div class="jsl-step"><span class="jsl-eyebrow">Your browser</span><strong>Press a button</strong><span>Find jobs, Score jobs, Add a job, Review fit and draft</span></div>
  <div class="jsl-arrow" aria-hidden="true"></div>
  <div class="jsl-step"><span class="jsl-eyebrow">JobSleuth server</span><strong>Checks the run's rules</strong><span>Answers only on this computer</span></div>
  <div class="jsl-arrow" aria-hidden="true"></div>
  <div class="jsl-step jsl-key"><span class="jsl-eyebrow">Your own Claude account</span><strong>Starts Claude Code</strong><span>In your job-search folder</span></div>
  <div class="jsl-arrow" aria-hidden="true"></div>
  <div class="jsl-pair">
    <div class="jsl-step"><strong>Runs the job-search tools</strong><span>Search, score, draft</span></div>
    <div class="jsl-step"><strong>Asks before it acts</strong><span>Allow or Deny cards, and some actions never allowed</span></div>
  </div>
  <div class="jsl-arrow" aria-hidden="true"></div>
  <div class="jsl-step"><span class="jsl-eyebrow">Exporter</span><strong>A fresh snapshot of the folder</strong></div>
  <div class="jsl-arrow" aria-hidden="true"></div>
  <div class="jsl-step jsl-end"><strong>The screens update</strong><span>Job matches, Applications, Research, Reports</span></div>
</div>

<style>
  /* Markup, not an image, so the text stays crisp and wraps on a phone.
     Same idiom as the YouTube Capture Pipeline flow; colours are home.css accent tokens. */
  .jsl-flow { display: flex; flex-direction: column; align-items: center; margin: 32px 0 40px; }
  .jsl-step {
    display: flex; flex-direction: column; gap: 2px; width: 100%; max-width: 340px;
    padding: 12px 16px; border: 1px solid var(--accent-bdr); border-radius: 10px;
    background: #fff; text-align: center; line-height: 1.35;
  }
  .jsl-step strong { font-size: .95rem; font-weight: 700; color: var(--ink); }
  .jsl-step span { font-size: .85rem; color: var(--ink-3); }
  .jsl-step .jsl-eyebrow {
    font-size: .625rem; font-weight: 600; letter-spacing: .18em; text-transform: uppercase;
    color: var(--accent);
  }
  .jsl-key { background: var(--accent-wash-2); }
  .jsl-end { background: var(--accent-tint); border-color: var(--accent); }
  .jsl-arrow { width: 2px; height: 22px; background: var(--accent-bdr); position: relative; }
  .jsl-arrow::after {
    content: ""; position: absolute; left: 50%; bottom: -1px; transform: translateX(-50%);
    border: 5px solid transparent; border-top-color: var(--accent-bdr); border-bottom: 0;
  }
  .jsl-pair {
    display: grid; grid-template-columns: 1fr 1fr; gap: 16px; width: 100%; max-width: 560px;
  }
  .jsl-pair .jsl-step { max-width: none; }
  @media (max-width: 600px) {
    .jsl-pair { grid-template-columns: 1fr; gap: 12px; }
  }
</style>

## You stay in charge of every step

When Claude wants to run a command, a card says what it wants to do, with Allow and Deny, and the run waits for you. Some things are always refused, whatever you choose, and the card marks them "Never allowed."

Drafting works the same way. JobSleuth stops at the fit check before it writes anything, and the finished CV and cover letter are yours to read, change and send. Applying stays with you.

## Built by my software factory

I built the first two phases working with Claude Code directly. From the browser interface on, my software factory has built it, one issue at a time: triage, plan, build, a check stage with agent reviewers, then one question to me. Land it, or send it back? I answer every one.

As of January 2, 2027, that's 124 merged pull requests since the repository started on December 2, and 1,090 passing tests at the latest merge. Changes to what a run does also get a run with the real Claude Code, on a copy of my folder, before I say yes. The [factory post](/post/i-built-a-software-factory-but-i-run-it-like-a-kitchen) covers why that step catches what the tests can't.

## Stack

| Piece | Role |
|---|---|
| Bun and TypeScript | Runtime and language, the same commands on Windows, macOS and Linux |
| React and Vite | The screens |
| Hono | The local server, listening on this computer only |
| SQLite | Run history, usage log and hidden jobs |
| Claude Code | Does the work, signed in to each person's own Claude account |
| Python and LaTeX | The job-search folder's tools: the snapshot exporter and the PDF builder |
| Archon | The workflow engine under my software factory, which builds JobSleuth |

## What it took to build

**It runs on your own Claude account, with no login of its own.** My first plan had each person bring their own AI agent or paste in an API key. Anthropic's terms don't let an app send people's requests through their Claude plan, so an app with Claude built in needs an API key, paid per use, and setting one up is a real hurdle for a non-technical colleague. So JobSleuth doesn't sign in to anything. Each person installs Claude Code and signs in to it themselves, with their own paid plan. JobSleuth starts that Claude Code in their job-search folder, reads what it's doing as it works, and shows its permission questions as the Allow and Deny cards.

That choice shaped the rest. Each person's search lives in their own folder on their own computer, and nothing is shared between installs. It also means JobSleuth is careful about what it starts: on Windows it won't run a Claude Code installed with npm, because that version is a script the system hands to a shell, which would read the arguments as commands of its own. The install guide uses Anthropic's own installer for that reason.

## The code

JobSleuth is on GitHub, with an install guide for Windows 10 and 11: [amy-young/jobsleuth](https://github.com/amy-young/jobsleuth). The job-search folder it works with is [amy-young/job-search-kit](https://github.com/amy-young/job-search-kit).
