---
title: "Knowledge Base for Design"
tags: [knowledge-base, rag, research, ai, data]
status: draft
source: "articles/03.md"
---

# Knowledge Base for Design

## Summary

Recording research data in a shared format is the necessary condition, but not yet sufficient. For that material to become genuinely useful, it must flow into a knowledge base that grows over time — instead of remaining a collection of isolated files nobody rereads once they are archived.

## Two levels of the knowledge base

### Level 1: RAG (Retrieval-Augmented Generation)

A RAG system applies semantic retrieval to one's own base of markdown notes. It breaks documents into fragments and makes them retrievable in response to a specific query. The quality of that retrieval depends directly on the work done during [[Ingestion]]: notes already organized into distinct units with consistent metadata lend themselves to precise retrieval, because every fragment returned is already a complete unit of meaning.

Every new note collected — from an interview or a desk research session — gets automatically related to everything gathered previously. Contradictions between old and new data surface at the moment of retrieval, instead of staying hidden until someone happens to notice them.

### Level 2: LLM Wiki

A structured, cross-referenced set of collected notes, meant to be queried by a language model on a single precise point, without having to traverse the entire corpus every time a detail is needed. Updated incrementally as new research arrives.

Unlike a traditional archive built for occasional human consultation: here every note is a node connected to other nodes, every update enriches the whole network instead of staying isolated in a new file, and the entire base becomes, over time, something to address with precise questions rather than a place to search hoping to find something.

## Output

The result of an [[Ingestion]] phase carried out this way is not simply more data: it is a living knowledge base, fed by heterogeneous sources but recorded uniformly, already ready to be queried precisely in the [[Synthesis]] phase.

## Links

- [[Ingestion]]
- [[Markdown as Research Format]]
- [[Synthesis]]
- [[Traceability in Spec Driven Design]]
