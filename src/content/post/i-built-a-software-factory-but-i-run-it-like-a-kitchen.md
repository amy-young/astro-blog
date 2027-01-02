---
layout: ../../layouts/post.astro
title: I built a software factory, but I run it like a kitchen
description: "What building my own AI engineering department taught me about trust, and why one in ten changes still needed me."
dateFormatted: Dec 30, 2026
tags: ["Software Factory", "AI Agents", "Claude Code", "Testing", "Archon"]
heroImage: /assets/images/posts/i-built-a-software-factory-but-i-run-it-like-a-kitchen-hero-v3.webp
showHeroInArticle: false
headerImage:
  src: /assets/images/posts/i-built-a-software-factory-but-i-run-it-like-a-kitchen-header-v2.webp
  alt: "Automate the work. Never outsource taste. A chef plates sushi with tweezers at the pass while her kitchen team rolls, slices and cooks behind her."
  width: 1600
  height: 582
  mobileSrc: /assets/images/posts/i-built-a-software-factory-but-i-run-it-like-a-kitchen-header-mobile-v2.webp
  mobileWidth: 1122
  mobileHeight: 1402
hook: ["Automate the work.", "Never outsource taste."]
---


I built a software factory this fall, and I want to start with why, because the why is the part I'd tell you over dinner.

I have more ideas than hours. I work full time, and the projects I care about outside of work were moving, but the building took too much of the time I had. I needed a way to move faster. A software factory gave me an engineering department, a team that helps me execute my ideas.

Is that your whole AI system? Is it everything you need to run your organization, your department or your business? No, of course not. When you start building an agentic system, you start with the things you know best. For me that's product, marketing and research, so I built those first. In my career I've been an entrepreneur who owned every facet of a business, and I've worked inside a large organization. Whether you own a business or work inside an organization, you need good systems and systems thinking, so you can bring in the context your department or role sits in and shape your AI system around that framework.

Your AI system, like my [PKA system](/project/personal-knowledge-system) (my personal knowledge system, an AI orchestration layer across my work, my ventures and my life), wraps around everything. If this post does one thing, I want it to be this: build one. It has changed my life and the way I work, and I really can't imagine not having my AI system now. The software factory is the newest piece.

## A kitchen, not a factory

*Is "factory" even the right word?*

Not quite, and a lot of people building these systems have said the same. One of them is Lauren Tan, who would like the phrase retired. She's one of the most prolific contributors to Grok Bot, her team lands thousands of pull requests a month, and when [Gergely Orosz asked how](https://newsletter.pragmaticengineer.com/p/what-is-a-software-factory), the answer wasn't more agents. It was engineering rigor, static analysis and verification.

In a talk this fall she offered a better picture: a Michelin kitchen. A factory stamps out identical copies on an assembly line. A kitchen makes each plate, and someone is still answerable for every one that goes out to the table. When agents take over part of the cooking, she said, the work becomes arranging the kitchen: who stands at the stove, what tools they have, how they're trained, how many prep cooks for every chef. Partway through the talk she crossed out "software factory" on her own slide.

That picture landed for me, because my first business as an entrepreneur was a restaurant. I know what it takes to develop dishes that are delicious and appealing, the kind people come back for, and I know what a kitchen looks like when it's working. You're still running the kitchen. You have a sous chef, who in my setup is something like a chief of staff. You have line cooks, prep cooks, and all the other talent in the room. And you step in to provide taste, presentation and quality. Not at every station, and not at every phase of every dish. You don't need to be involved in all of them. You need to be involved in the important ones.

So why keep the word? Orosz calls "software factory" the phrase of 2026. He'd hardly heard it before this year, and since the summer it's been everywhere. The idea is old (he traces the term to 1968), but once a name like that catches on for a new kind of AI work, it's what people search for and what the tools call themselves. The pack I run is literally called the software factory pack. So I'll use the word people look for, and keep the kitchen for what it should mean: a place where someone tastes the plates that matter before they leave.

## Is it worth building one?

*Isn't this just the hype of the month?*

I was curious about that too, because people online don't agree. Orosz points out that software factories were tried decades ago and fell out of fashion when the focus shifted to good engineering practice, and that something similar could happen again. Sean Goedecke argued this month that [software factories should have a low output volume](https://www.seangoedecke.com/software-factories-should-have-a-low-output-volume/), that the ideal factory writes a lot internally and ships a few targeted changes that are actually good.

Both are fair. Here's what it looked like from my kitchen. I'm not building fast, because I'm also working. Even so, between December 4 and December 18 the factory merged 99 pull requests into one app. Then I left for a holiday trip, and it merged three more while I was away. A hundred pull requests in two weeks, around a full-time job? I think that's great. Not because volume is the goal (Goedecke is right about that), but because each one was a change I'd asked for and said yes to.

Is it the be-all and end-all? Right now, probably not. It still needs policies, checks and management, and the rest of this post is about how much. But things in AI are changing constantly. The projects I can take on today aren't the ones I could take on six months ago or a year ago, because the models keep getting better and people keep building new things. And if you can see a bigger picture, a longer-term goal or an application you want to exist, a kitchen like this is already worth having.

## What my kitchen looks like

*Is this one of those lights-out setups?*

No. Mine is small and deliberately supervised. It runs on [Archon](https://github.com/coleam00/Archon), Cole Medin's open-source workflow engine, with the Dynamous community's software factory pack, and right now it's mostly building one project: [JobSleuth](/project/jobsleuth). Others are lined up next, including a directory of memory care centers.

I picked that project for a reason. I work at a research organization at a university, and this fall we were waiting to hear whether our funding would be renewed. If it wasn't, my team and I would be out looking for very targeted jobs, roles in the life sciences that call for specialized skills, and finding a really good match in that market takes a lot of sorting and sifting. I wanted a tool that did the sifting, for my team and for me. It seemed like a great first application for a factory: useful right away, with real stakes and real users.

It turned out to be a good call. In mid-December we found out our funding will not be renewed. The tool I started building just in case is now the one I use every day.

JobSleuth is the first app my factory built. It's the screen for my own job search. Behind it sits AI Job Search, a folder of Claude Code tools that finds postings, scores each one against my background and preferences, and helps me draft applications. JobSleuth puts all of that in a browser: the jobs it found and why each one scored the way it did, the applications in progress, and a box where I can paste a link to a posting I found myself and have it scored like the rest. It's built on Bun, React and TypeScript, and it runs Claude Code signed in to each user's own account, so each person's search lives in their own folder on their own computer. This month the first colleague installed a copy.

I built the first two phases the usual way, working with Claude Code directly. From the browser interface on, the factory has built it. That makes JobSleuth a good test. It's a real app that real people use for something they care about, and it was small enough when the factory took over that I knew every part of it.

I didn't run the factory on its own for long, either. Right after the initial setup, I connected it to the agentic system I've been building for almost two years, my personal AI orchestrator. That's my sous chef. It runs the factory day to day, tracks what each run is doing, tells me when the factory needs my attention, and we work through each build together.

On the line, an issue goes in. The factory triages it, plans it, builds it in its own copy of the repository, then sends it through a check stage where agent reviewers look at the code, the tests and the product (including screenshots at desktop width and at a real phone width, light and dark). If everything passes, it hosts the change and asks me one question: land it, or send it back?

That question is the land gate, my spot at the pass. Mine is in shadow mode. The factory has a written policy for what it could merge without asking, but for now it asks about everything, and I answer every time.

Which raises the question every chef eventually has to answer: which plates actually need me? Tan's most useful contribution is a drawing. She calls it [the inverse pyramid of trusting agents](https://poteto.fyi/en/prompts/the-inverse-pyramid-of-trusting-agents/), and it ranks the places a fix can live, from the one that costs least and holds best to the one that costs most:

1. **The codebase.** Better architecture, stronger types, clear boundaries, so the easy thing is the right thing.
2. **Static analysis.** Lint rules, tests, CI. Cheap, deterministic, and they run every time.
3. **Prose.** Rules, AGENTS.md, skills. Anything that needs the agent's judgment to apply.
4. **Human review.** The hardest layer to scale.

Most of your effort belongs at the top. Every problem caught at the bottom is a problem that the layers above it let through.

So I counted.

## I counted instead of guessing

*How do you know which layer is doing the work?*

The factory keeps a database of every run and every question it asked me, so I read it. Read-only, on December 29:

- 102 items reached the check stage, and the agent reviewers sent 84 of them back at least once. Most only once; fourteen twice; one four times.
- I answered the land gate 139 times. I said land 107 times and sent the change back 32 times.

Then I read all 32 send-back notes and sorted each one into a single group.

About twelve were catch-up: the change needed updating because another change had merged first. Four were my taste, wording or behavior I wanted different. Two I couldn't classify from the note alone.

**And about fourteen were real defects.** Changes that had passed the automatic checks for coding mistakes, passed every test on Windows and Linux, passed the agent reviewers, and were still broken.

That's roughly one in ten of everything the factory asked me to merge, caught by the layer Tan calls the hardest to scale: me.

## My tests were checking a world that doesn't exist

*If the tests passed, what were they testing?*

When I sorted those fourteen by where each defect actually showed up, they fell into four groups.

About six only appeared when I ran the real Claude Code against a copy of my folder. One feature passed every check while the real Claude couldn't save anything at all.

About five only appeared with real data. For example, when a posting doesn't say whether a job is remote, hybrid or in the office, my job-search tools record that as "unstated." The sample data in the tests never included that answer, so nothing caught the app mishandling it.

Two were browser interactions no test exercised. One was a requirement written into the issue that never got built, and nothing checked for it.

Then I looked at what the tests run against. JobSleuth's tests never start the real Claude Code, which is the right rule: tests have to be fast, free and safe. Instead, they feed the app pretend answers, scripts of what Claude would say back, written ahead of time. My coding agents wrote every one of those 39 scripts themselves. None was recorded from the real Claude Code. The sample job-search folder the tests use is made up too, which it has to be in a public repository, but the agents shaped it from what they assumed my tools write, not from what they actually write. The AI was testing the code against its own guesses about reality.

So layer two was strong on hygiene and blind on realism. It checked the code against a world the agents had imagined, and the real world kept disagreeing.

A test is only as honest as the world it runs in.

## The fix goes in the cheapest layer, not the loudest

*Wouldn't more review agents catch these?*

The reviewers already do real work. They sent 84 of 102 items back at least once, and I never had to see any of those problems.

But look at where the review agents sit in Tan's drawing. They work from prose: the policy files, the engineering conventions, the design reference. Prose is layer three. It needs judgment to apply, and a reviewer checking the code against the same imagined test world gets fooled the same way the tests do, at a higher price. Another reviewer would add cost at a layer that can't see the problem.

So the fixes I filed go into layer two, and none of them adds an agent:

- **Capture real answers, with made-up details.** A small tool saves what the real Claude Code says back during an actual session, swaps every real detail for a made-up one, and refuses to save the file if anything real is left. I run it by hand; tests still never start the real Claude.
- **Make the sample folder match the real one.** Same fields, same defaults, same headings as what the job-search tools actually write, with a test that fails when the real format changes.
- **Every requirement in an issue gets a test.** Or the pull request says why it can't be tested.
- **Build the app as part of the checks.** Small insurance: today the checks look for coding mistakes and run the tests, but never build the finished app the way a user gets it.

The pattern Tan describes is to treat every correction as a question: what's the cheapest layer that could have caught this? For me the answer was the same fourteen times: a more honest test.

## When I'll let it merge on its own

*So when does the factory get to stop asking?*

Not yet, and not on a feeling.

The written policy would have let some of those fourteen defects through without asking me. So the land gate stays in shadow mode until the realism fixes land. After that, I'll watch the next twenty changes it asks about. If at most one of them is a real-defect send-back, and the rest are catch-up or taste, I'll switch it on. Even then, any change to the files that control what the app's Claude is allowed to run will still ask, because a mistake there costs the most.

I wrote the rule down before I needed it, and I put a date on my task list to re-run the count. A gate that opens because I'm tired of answering it has opened for the wrong reason.

## Where this leaves you

If you run a factory, or any agent pipeline with a human at the end: count what the human catches. The send-back notes are the cheapest audit you'll ever do, because they're the only place the reason for a rejection is already written down.

If your app uses an AI model, look at how your tests handle it. Tests usually don't call the real model, because that's slow and costs money, so they feed the app pretend answers instead. Find out where those answers came from. If a person or an agent wrote them ahead of time, your tests are checking a guess about what the model will say, not what it actually says. Capture a few real answers and test against those.

If you're deciding when to trust a pipeline to merge on its own: pick the number first. Then let the count tell you.

What I like most about Tan's pyramid is that it turns a vague worry, am I reviewing too much, into a question with an answer. I'm still tasting every plate, and I expect to be for a few more weeks. But now I know what I'm catching. Most of the defects weren't a cook's mistake. It was the pantry: the tests were cooking with ingredients I'd imagined. Fix the pantry, and the person at the pass has less to send back.

## Start now, while it's still changing

Here's what I've found in my own work with AI: start, and lean into the things that interest you. What first caught your attention, and what you started building, will be different in six months. That's the point. You'll have a head start, and you'll have watched the evolution happen: what improved on its own, what you improved yourself, and what you and your AI orchestrator worked out together. All of that will change, and it'll be richer, with more depth, and it'll let you do things you couldn't do before.

If you're at all interested in building applications to open source, or with an eye to selling someday, or if you're building workflows and internal apps inside your own organization to clear bottlenecks and automate the work that slows everyone down, follow the conversation about software factories. Or, as I like to call mine, my culinary cohort.

---

## Sources

- Lauren Tan (@poteto), ["The inverse pyramid of trusting agents"](https://poteto.fyi/en/prompts/the-inverse-pyramid-of-trusting-agents/), 2026-10-16: the four layers (codebase, static analysis, prose, human review) and "most of your effort at the top, least at the bottom"
- Remy, ["Trust First, Then Parallel: What Lauren Tan's Talk Actually Argues"](https://redreamality.com/blog/lauren-tan-poteto-trust-before-parallel/), redreamality, 2026-10-05: the Michelin kitchen comparison (not an assembly line; a person answerable for what goes to the table; who stands at the stove, tools, training, ratio of prep cooks to chefs), crossing out "software factory," and ranking each correction by layer
- Gergely Orosz, ["What's a 'software factory' anyway?"](https://newsletter.pragmaticengineer.com/p/what-is-a-software-factory), The Pragmatic Engineer, 2026-12-08: phrase of the year 2026, hardly heard before this year and everywhere since summer; earliest use 1968 (Bob Bemer); Tan on rigor, static analysis and verification, and retiring the phrase
- Sean Goedecke, ["Software factories should have a low output volume"](https://www.seangoedecke.com/software-factories-should-have-a-low-output-volume/), 2026-12-11
- JobSleuth factory figures: read-only count of the Archon database and the JobSleuth repository, 2026-12-29
