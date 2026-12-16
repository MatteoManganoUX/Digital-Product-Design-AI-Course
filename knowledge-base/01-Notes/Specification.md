---
title: "Specification"
tags: [spec-driven-design, specification, method, prompt]
status: draft
source: "articles/03.md"
---

# Specification

## Summary

Specification is the third phase of [[Spec Driven Design]] and the conceptual heart of the method. The touchpoints, features, and user stories produced in [[Synthesis]] are transformed into prompts that describe the product's functioning logic — written requirements that are verifiable, shareable, and above all promptable.

## What a specification is — and what it is not

A specification in this sense is not a technical document. It does not mention which programming language will be used, does not describe the backend architecture, does not specify which database will hold the data. It describes **only logic**: when a user performs a certain action, what happens; which states a given interface element can take on; which conditions determine which behavior. It is a purely functional description, deliberately stripped of implementation details, because its purpose is not to say *how* to build the product, but *what* the product needs to do.

## The specification as the successor to the wireframe

In traditional design, the wireframe served exactly this function: communicating a product's structure and behavior without yet committing to visual style or technical detail. The specification produced at this phase serves the same conceptual function, but with a level of detail a traditional wireframe could never reach.

A classic wireframe, however accurate, remains a static artifact: it shows screens and arrows, but cannot precisely describe every logical condition, every edge case, every variation in behavior depending on system state. A carefully written prompt can do exactly that — structured natural language allows conditions, exceptions, temporal sequences, and relationships between elements to be described with a level of granularity a box connected by an arrow could never represent.

## Anatomy of a specification unit

- **Actor** — who performs the action (a user type, the system itself, an external trigger)
- **Action** — what the actor does or what event occurs
- **Response** — what the product does in return
- **Conditions** — under what circumstances this behavior applies, and what happens in edge cases
- **State changes** — what is different in the system after this interaction

## The specification as a shared language

It serves three audiences simultaneously: the designer who writes it, the developer who will build it, and the AI that will generate the first prototype from it. For all three it must be:

- **Verifiable** — every requirement is checkable: either the product does what it says, or it doesn't.
- **Shareable** — written in plain language, with no assumptions about who is reading it.
- **Promptable** — structured so it can be passed directly to a language model as context, without needing to be rewritten or summarized first.

## Closing the traceability loop

Every specification unit can be traced back to a precise user story, every user story to a feature identified in [[Synthesis]], every feature to a touchpoint mapped from the raw data gathered in [[Ingestion]]. At no point along this path is there an interpretive leap that leaves no trace.

## Output

The specification is the direct input for [[Scaffolding]]: it is passed to the AI to generate the base technical structure of the prototype.

## Links

- [[Spec Driven Design]]
- [[Synthesis]]
- [[Scaffolding]]
- [[Traceability in Spec Driven Design]]
