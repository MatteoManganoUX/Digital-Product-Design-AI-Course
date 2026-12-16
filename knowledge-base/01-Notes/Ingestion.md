---
title: "Ingestion"
tags: [spec-driven-design, research, ingestion, data]
status: draft
source: "articles/03.md"
---

# Ingestion

## Summary

Ingestion is the first phase of [[Spec Driven Design]]: the moment when raw material enters the process with no processing yet. The name comes from data pipelines: here we don't judge or filter, we acquire.

## Details

Not all research benefits equally from the involvement of AI. The fundamental distinction is between [[Two Modes of Research|two modes of research]]:

- **Human-led research** — interviews, field observations, workshops: here AI stays in a supporting role (transcription, first organization of the material), never as the executor of the interaction.
- **AI-led research** — desk research, competitive analysis, trend mapping: here AI leads the work at a scale no single researcher could manage in the time a real project allows.

Both modes must converge on the same output format: [[Markdown as Research Format|structured markdown with explicit metadata]].

## From collection to a knowledge base

Collected material must not remain a collection of isolated files: it must flow into a [[Knowledge Base for Design|knowledge base]] that grows over time and can be queried with precision in the next phase. The key mechanism is RAG (Retrieval-Augmented Generation) applied to markdown notes.

## Output

A living knowledge base: fed by heterogeneous sources but recorded uniformly, already ready to be queried precisely in the [[Synthesis]] phase.

## Limits of AI in this phase

AI cannot replace the researcher in the room. It cannot read a hesitation, notice that someone's answer changed when the question was rephrased, or build the trust that leads a user to share something genuinely unexpected. Knowing where to keep AI out is as important as knowing where to let it lead.

## Links

- [[Spec Driven Design]]
- [[Two Modes of Research]]
- [[Markdown as Research Format]]
- [[Knowledge Base for Design]]
- [[Synthesis]]
