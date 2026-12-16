# Instructions for automated agents (ingestion)

This file is meant to be read by external agents and LLMs that need to import raw documents into this knowledge base. Follow it to the letter: consistency between notes is what makes the wiki navigable for both humans and other agents.

## Folder structure

- `00-Inbox/` — Raw notes not yet processed or linked.
- `01-Notes/` — Permanent atomic notes: one concept per file.
- `02-Projects/` — Notes tied to projects with an outcome and a deadline.
- `03-Areas/` — Ongoing areas of responsibility, with no end date.
- `04-Resources/` — Reference material: articles, research, external sources.
- `05-Archive/` — Concluded notes and projects, kept for historical context.
- `Templates/` — Frontmatter and structure templates for new notes.
- `06-Attachments/` — Images, PDFs and other files embedded with ![[..]].

New raw content that has not been processed yet goes in `00-Inbox/`. Do not create new top-level folders without an explicit reason: reuse the existing ones.

**Important — do not leave output in the raw files folder.** When you turn a raw file from `00-Inbox/` (or any other source folder) into a structured note, write the resulting note in `01-Notes/` (or the folder that fits its content: `02-Projects/`, `03-Areas/`, `04-Resources/`), **never in the same folder as the original raw file**. Once the note has been created successfully, move the original raw file to `05-Archive/raw-imports/` (create it if it does not exist): the raw files folder must stay empty of items already processed, otherwise they would be processed again at the next scan.

## Required format for every note

Every `.md` file created or modified MUST start with a YAML frontmatter with these fields:

```yaml
---
title: "Descriptive and specific title"
tags: [tag-one, tag-two]
created: YYYY-MM-DD
status: draft
source: "original-file-name-or-url (if imported from an external document)"
---
```

## Content rules

1. **One note = one atomic concept.** If the source document covers several distinct topics, split them into separate notes instead of merging them into one long file.
2. **Do not invent information.** Reorganise, summarise and fix the formatting of the source text, but do not add facts that were not in the original material.
3. **Self-contained sentences.** Anyone reading a note in isolation (human or agent) must be able to understand its context without opening other notes.
4. **Explicit links, not implicit ones.** When you mention a concept that has (or deserves) its own note, link it with the wikilink syntax `[[Note Name]]`. Avoid vague references such as "as mentioned above".
5. **File names consistent with the title.** The file name must match the frontmatter `title` (e.g. `title: "OAuth2 Authentication"` → `OAuth2 Authentication.md`).
6. **Do not overwrite existing notes** without a reason: if a note with the same name already exists, decide whether to update it (keeping its history and tags) or to create one with a different name, instead of overwriting it silently.
7. **Update the index.** If you create a relevant note, add a link to it from `_index.md` or from a relevant section index note, so it stays reachable.

## Minimal valid example

```markdown
---
title: "API rate limiting"
tags: [api, backend]
created: YYYY-MM-DD
status: draft
source: "backend-team-meeting-notes.txt"
---

# API rate limiting

## Summary

The team decided to introduce a limit of 100 requests per minute per client on all public APIs, with a 429 response above the threshold.

## Details

...

## Links

- See also: [[OAuth2 Authentication]]
```

## Available template

Use `Templates/note.md` as the starting point for new notes whenever possible.
