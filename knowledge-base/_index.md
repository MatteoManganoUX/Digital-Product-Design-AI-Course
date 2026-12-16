---
title: "Digital Product Design in the AI Era"
tags: [moc]
---

# Digital Product Design in the AI Era — Index

This is the vault's index note (MOC, *map of content*). Every folder has a precise purpose; add a link here when creating an important new note, so the structure remains navigable both for you and for an LLM assistant.

If an external automated agent needs to import documents into this knowledge base, it must first read [AGENTS.md](AGENTS.md): it defines the required frontmatter format and ingestion rules.

## Structure

- **00-Inbox** — Raw notes not yet processed or linked.
- **01-Notes** — Permanent atomic notes: one concept per file.
- **02-Projects** — Notes tied to projects with an outcome and a deadline.
- **03-Areas** — Ongoing areas of responsibility, with no end date.
- **04-Resources** — Reference material: articles, research, external sources.
- **05-Archive** — Concluded notes and projects, kept for historical context.
- **06-Attachments** — Images, PDFs, and other files embedded with ![[..]].

## Conventions for LLM-readable notes

1. **Atomicity**: one note per concept, clear and specific title.
2. **Consistent frontmatter**: `title`, `tags`, `created`, `status` on every note (see `Templates/note.md`).
3. **Explicit links**: use `[[wikilinks]]` instead of implicit references; avoid ambiguous pronouns between notes.
4. **Self-sufficient context**: anyone reading a note in isolation (human or LLM) must understand its meaning without having to trace back to other notes.
5. **Update the MOC**: every relevant note should be reachable from this page or from a section index.

## Notes

### Method — Spec Driven Design

- [[Spec Driven Design]] — method overview and the 10 phases
- [[Traceability in Spec Driven Design]] — the founding architectural principle
- [[Data as the Central Thread in Design]] — why data stays central throughout the entire process
- [[Full-Stack Designer in the AI Era]] — what it means today to move along the entire chain
- [[Tool Agnosticism]] — why the method does not depend on specific tools
- [[Building Custom Design Tools]] — building your own tools with AI (see: Orbital)

### Process Phases

- [[Ingestion]] — acquiring raw material
- [[Two Modes of Research]] — human-led vs. AI-led research
- [[Markdown as Research Format]] — the common format for all research data
- [[Knowledge Base for Design]] — RAG + LLM wiki applied to design research
- [[Synthesis]] — touchpoints, features, user stories
- [[Specification]] — the functional prompt as the successor to the wireframe
- [[Scaffolding]] — technical structure and the cost of unstructured files
- [[Web Components Analogy with Figma]] — the parallel between Figma components and web components
- [[Direction]] — moodboard, annotation, the DESIGN.md document
- [[Implementation]] — applying style without losing control
- [[Refinement]] — the three paths to the final result
