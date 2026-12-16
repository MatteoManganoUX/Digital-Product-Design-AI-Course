# Course plan

Every lesson of the course: its goal, its central principle, its macro topics and its blocks.

## Lesson 01 — Introduction

**Duration:** 6h

**Goal**

Students are on board with AI, they know what we will do, they know the brief and they are up and running tech wise to start working on the course
1. A GitHub account and a working repository

2. An IDE installed or accessible

3. A cloud AI coding agent selected and tested

4. A basic understanding of the course method

5. One of the two briefs selected

6. A first project folder with a clear structure

7. A first project note describing the brief, user, context, and initial questions

8. A defined homework task for the first Ingestion lesson

Create a repository, open it in the chosen IDE, ask the coding agent to create a structured Markdown file, review the output, and commit the result to GitHub

**Central principle**

AI is only as valuable as the design process around it: clear context, structured artefacts and human judgement turn fast generation into meaningful design work.

**Macro topics**

- Intro to AI
- Design end to end
- The method and its relationship with tools

| Duration | Type | Block | Content |
|---|---|---|---|
| 30 min | Theory | Welcome | Course structure, end-to-end workflow, individual project model |
| 30 min | Theory | What is an LLM? | Token prediction, conceptual model, structural limits |
| 30 min | Theory | AI and design | Design–development convergence; what remains human |
| 30 min | Theory | AI ecosystem | Local vs cloud models, privacy, costs, tool choice |
| 30 min | Theory | Connected AI | MCP, knowledge bases, RAG, fine-tuning and document stores |
| 30 min | Theory | Method | Tool independence, tool choice and building personal tools |
| 30 min | Theory | Demonstration | Raw research → insight → specification → prototype; traceability |
| 30 min | Practice | Technical setup | GitHub, IDE and AI agent setup |
| 30 min | Practice | Technical setup | Repository, first files, AI-generated change and commit |
| 30 min | Theory | Brief presentation | Context, scope, constraints and design challenges |
| 30 min | Practice | Brief selection | Compare and select one brief |
| 30 min | Practice | Project framing and closing | Initial questions, first artifact, homework and next steps |

## Lesson 02 — Ingestion

**Duration:** 3h

**Goal**

Students will create:
- Their research plan.
- One sample human-led research note.
- One sample AI-led research note.
- The initial knowledge-base structure.

Define one human-led activity—interview, observation or workshop—and one AI-led activity—desk research, competitive analysis or trend mapping. Record both using the same Markdown metadata structure.

**Central principle**

Research quality depends on how evidence is collected, structured and made retrievable—not simply on how much material AI can process.

**Macro topics**

- Human-led and AI-led research
- AI’s role and limitations in research
- Structuring research evidence in Markdown
- Building a research knowledge base
- Selecting tools for different research tasks
- Applying the workflow to the selected brief

| Duration | Type | Block | Content |
|---|---|---|---|
| 30 min | Theory | Research with AI | Human-led vs AI-led research; what AI supports and cannot replace |
| 30 min | Theory | Common format | Why Markdown; research-note structure; metadata and headings |
| 30 min | Theory | Research workflow | How to treat interview, observation and desk-research material uniformly including transcript and how to use them |
| 30 min | Theory | Knowledge base | RAG, retrieval quality, LLM wiki and cross-referenced notes |
| 30 min | Theory | Tool selection | Exploratory research tools vs long-document reasoning tools; citations and source quality |
| 30 min | Practice | Guided exercise | Define one human-led and one AI-led research activity; create initial Markdown notes |

## Lesson 03 — Research Lab

**Duration:** 3h

**Goal**

Complete the human-led and AI-led research activities.:
- Improve research questions.
- Structure and clean Markdown notes.
- Expand the knowledge base.
- Check source quality and confidence.
- Identify contradictions and research gaps.

Output: a reliable, structured research knowledge base ready for synthesis.

**Central principle**

A research workflow becomes useful when every source is transformed into structured, comparable and traceable evidence.

**Macro topics**

- Hands on

| Duration | Type | Block | Content |
|---|---|---|---|
| 30 min | Practice | Review research questions and research plan |  |
| 30 min | Practice | Conduct or analyse human-led research |  |
| 30 min | Practice | Run AI-led research and collect sources |  |
| 30 min | Practice | Clean and normalise Markdown notes |  |
| 30 min | Practice | Build the knowledge base and identify gaps |  |
| 30 min | Practice | Review, document next steps |  |

## Lesson 04 — Synthesis

**Duration:** 3h

**Goal**

- Define exactly what to extract.
- Refer to specific sections or types of evidence.
- Require a structured output.
- Include explicit source references or quotations.

Difference between:
- Extractive prompting: organise and transform what is already present.
- Generative prompting: ask the model to create new interpretations or proposals.

**Central principle**

AI can accelerate the movement from evidence to patterns, but the designer remains responsible for deciding which patterns become meaningful insights.

**Macro topics**

- From research evidence to structured synthesis
- Identifying touchpoints and features
- Translating features into user stories
- AI-assisted synthesis techniques
- Prompting for traceable and valid outputs
- Creating the synthesis document

| Duration | Type | Block | Content |
|---|---|---|---|
| 30 min | Theory | From evidence to structure | Synthesis as translation, not impressionistic interpretation; preserving traceability |
| 30 min | Theory | Touchpoints | Identify contact points from raw research before deciding on solutions |
| 30 min | Theory | From touchpoints to features | Define product capabilities anchored to evidence and touchpoints |
| 30 min | Theory | From features to user stories | Translate features into user needs, circumstances and expected value |
| 30 min | Theory | AI-assisted synthesis | Affinity mapping, clustering, HMWs and insight statements; extractive vs generative prompting |
| 30 min | Practice | Guided exercise and review | Build the synthesis document and check every item against the source material |

## Lesson 05 — Ideation Lab

**Duration:** 3h

**Goal**

- How-Might-We questions.
-Divergent ideation with AI.
- Concept generation from validated insights.
- Comparing alternative solutions.
- Feature prioritisation.
- Scope reduction for the prototype.

Output: a prioritised concept direction and a reduced feature set ready for specification.

**Central principle**

AI should expand the range of possible solutions, while the designer decides which ideas are relevant, valuable and feasible for the chosen problem.

**Macro topics**

- Hands on

| Duration | Type | Block | Content |
|---|---|---|---|
| 30 min | Practice | Review insights and define How-Might-We questions |  |
| 30 min | Practice | Divergent ideation without AI |  |
| 30 min | Practice | AI-assisted ideation and concept expansion |  |
| 30 min | Practice | Compare and cluster concepts |  |
| 30 min | Practice | Prioritise concepts and reduce scope |  |
| 30 min | Practice | Define selected concept and prepare specification inputs |  |

## Lesson 06 — Specification

**Duration:** 3h

**Goal**

Each student should produce:

- One specification unit for each user story.
- Specifications grouped by feature.
- A complete description of actor, action, response, conditions, edge cases and state changes.
- A source reference connecting each specification to the touchpoint and original research material.

The key principle is:
A specification is not a prompt written once and then discarded. It is a living design document that continues to evolve throughout implementation, refinement and validation

**Central principle**

A good specification translates design intent into behaviour that can be understood, implemented and evaluated by people and AI.

**Macro topics**

- Understanding functional specifications
- Specifications as a shared language
- The anatomy of a good specification
- From user stories to specifications
- Versioning, maintenance and traceability
- Creating the specification document

| Duration | Type | Block | Content |
|---|---|---|---|
| 30 min | Theory | What is a specification? | Definition, purpose and difference from technical architecture; specification as the successor to the wireframe |
| 30 min | Theory | Specification as shared language | Three audiences: designer, developer and AI agent; requirements must be verifiable, shareable and promptable |
| 30 min | Theory | Anatomy of a specification | Actor, action, product response, conditions, edge cases and state changes |
| 30 min | Theory | From user story to specification | Refine one user story and expand it into a complete functional specification |
| 30 min | Theory | Versioning and traceability | Specifications as living documents; updating decisions after implementation, refinement and validation |
| 30 min | Practice | Guided exercise | Transform the synthesis document into structured specifications, grouped by feature and linked to sources |

## Lesson 07 — Scaffolding

**Duration:** 3h

**Goal**

Each student should produce:
- A project scaffold based on the specification.
- Separate files for markup, styling and logic.
- A component-based structure.
- Basic interaction logic generated from the specification.
- A first evaluation against the specification.
- A short list of missing or incorrect behaviours.

**Central principle**

A well-structured prototype is not an early production system; it is a flexible environment for exploring and evaluating interaction decisions.

**Macro topics**

- Understanding scaffolding in software and design
- Why project structure matters
- Structuring projects with components
- Scaffolding and development coordination
- Scaffolding for mobile projects
- Generating and evaluating the project scaffold

| Duration | Type | Block | Content |
|---|---|---|---|
| 30 min | Theory | What is scaffolding? | Scaffolding in construction, software and design; project structure as the prototype’s foundation |
| 30 min | Theory | Why structure matters | Figma-file analogy; problems of a single index.html; cost in time, accuracy and tokens |
| 30 min | Theory | Structuring a project | Separate markup, styling and logic; introduce components and web components |
| 30 min | Theory | Scaffolding and development | Early architectural compatibility checks; what scaffolding should and should not solve |
| 30 min | Theory | Mobile projects | Why native builds are usually inefficient at this stage; simulating mobile through web technologies |
| 30 min | Practice | Guided exercise | Generate a scaffold from the specification; organise files by component; test the basic interaction logic against the specification |

## Lesson 08 — Direction

**Duration:** 3h

**Goal**

Each student should produce:
- A moodboard with 15–20 annotated references.
- A focused selection of 6–8 references.
- A DESIGN.md or StyleGuide.md.
- Defined visual and interaction principles.
- A direction document understandable without seeing the moodboard.

**Central principle**

Design direction turns subjective judgement into shared, structured guidance that both people and AI can understand and apply.

**Macro topics**

- Understanding art direction
- Curating and building a moodboard
- Making visual references machine-readable
- Creating the direction document
- Using AI to explore design directions
- Translating design direction into a system

| Duration | Type | Block | Content |
|---|---|---|---|
| 30 min | Theory | From function to direction | Art direction; moving from “it works” to “it has a face”; direction as a decision phase |
| 30 min | Theory | Building a moodboard | Selecting references; tools are secondary to curation, coherence and visual sensitivity |
| 30 min | Theory | Annotating references | Make the moodboard machine-readable; combine visual-model descriptions with personal judgement |
| 30 min | Theory | From moodboard to direction document | Structure of DESIGN.md / StyleGuide.md: colour, typography, spacing, density, interaction patterns and tone |
| 30 min | Theory | AI as a thinking tool | Explore and pressure-test alternative directions; integrate existing design systems, UI kits and tokens |
| 30 min | Practice | Guided exercise | Produce the moodboard, select key references and begin writing the direction document |

## Lesson 09 — Implementation

**Duration:** 3h

**Goal**

Each student should produce:
- Global design tokens.
- Styled base components.
- A first styled screen.
- An evaluation against the direction document.
- A second corrective iteration.
- A record of manual changes and AI-generated changes.

**Central principle**

The direction document becomes valuable only when it is translated into consistent tokens, components and repeatable implementation decisions.

**Macro topics**

- From functional scaffold to visual interface
- Prompting for style implementation
- Building consistent component systems
- Design tokens and CSS variables
- The prompt–evaluate–correct cycle
- Choosing between AI and manual intervention

| Duration | Type | Block | Content |
|---|---|---|---|
| 30 min | Theory | From scaffold to interface | What changes after scaffolding: visual layer, colour, typography, spacing, density and motion |
| 30 min | Theory | Prompting for implementation | Work from global tokens to base components and screen composition; define precise scope |
| 30 min | Theory | Component consistency | Local correctness vs system consistency; CSS custom properties and design tokens |
| 30 min | Theory | Prompt → evaluate → correct | Compare output with the direction document; identify and describe discrepancies precisely |
| 30 min | Theory | Manual intervention | When editing CSS or code directly is faster and more accurate than prompting |
| 30 min | Practice | Guided exercise | Pass the direction document to the agent; style tokens and base components; evaluate and correct |

## Lesson 10 — Refinement

**Duration:** 3h

**Goal**

Each student should produce:

- A refined prototype.
- A review against the direction document.
- A record of changes from the Implementation stage.
- The chosen refinement path and rationale.
- A list of unresolved issues.
- A note identifying whether any issue requires returning to the specification.

**Central principle**

Polish is systematic: small, deliberate corrections across hierarchy, spacing, states and consistency transform a functional prototype into a coherent experience.

**Macro topics**

- The role of manual refinement
- Evaluating generated interfaces
- Choosing between AI, Figma and code
- Using Figma in the refinement loop
- Distinguishing refinement from redesign
- Documenting and evaluating design changes

| Duration | Type | Block | Content |
|---|---|---|---|
| 30 min | Theory | Why refinement matters | The gap between “almost right” and “right”; why visual judgement cannot be fully delegated to AI |
| 30 min | Theory | Reviewing the interface | Typography, alignment, density, colour in context, interaction states and cross-screen consistency |
| 30 min | Theory | Three refinement paths | Agent conversation, Figma editing and direct code editing; when to use each path |
| 30 min | Theory | Figma and the round trip | Importing and editing the prototype in Figma; sending changes back to code through MCP, where available |
| 30 min | Theory | Refinement or redesign? | Identify cosmetic vs structural problems; return to the specification when necessary |
| 30 min | Practice | Guided exercise | Refine the prototype, compare it with the direction document and document all changes |

## Lesson 11 — Refinement Lab

**Duration:** 3h

**Goal**

- Design System integration
- Typography and spacing.
- Visual hierarchy.
- Component consistency.
- Interaction states.
- Cross-screen coherence.
- Figma/code round trips.
- Direct code corrections.
- Documentation of design decisions.

Output: a polished prototype, a documented refinement history and a clear list of remaining issues.

**Central principle**

Polish is systematic: small, deliberate corrections across hierarchy, spacing, states and consistency transform a functional prototype into a coherent experience.

| Duration | Type | Block | Content |
|---|---|---|---|
| 30 min | Practice | Review the refinement checklist and define priorities |  |
| 30 min | Practice | Typography, spacing and visual hierarchy |  |
| 30 min | Practice | Component and cross-screen consistency |  |
| 30 min | Practice | Interaction states and responsive behaviour |  |
| 30 min | Practice | Figma, code or agent-based refinement |  |
| 30 min | Practice | Document changes, unresolved issues and next actions |  |

## Lesson 12 — User test and Handoff

**Duration:** 3h

**Goal**

Each student should produce:

- A consolidated, navigable prototype.
- A defined master artifact.
- A design changelog.
- A specification-verification checklist.
- At least one validation session.

A list of findings classified as:
- Current-cycle fix.
- Specification update.
- Future backlog item.
- Updated specifications based on the results.

**Central principle**

Validation closes the loop between evidence, specification and prototype, turning observed problems into informed decisions for the next iteration.

**Macro topics**

- Consolidating the project artifacts
- Connecting screens and interaction flows
- Preparing the prototype for validation
- Spec verification versus user testing
- AI-assisted validation and edge cases
- Managing findings and updating the project

| Duration | Type | Block | Content |
|---|---|---|---|
| 30 min | Theory | Consolidating the project | Fragmentation between specification, generated logic, styling and manual refinement; define the master artifact |
| 30 min | Theory | Connecting flows | Connect screens, states and interactions; choose the appropriate fidelity for testing |
| 30 min | Theory | Preparing for validation | Design changelog, testing scope and required prototype preparation |
| 30 min | Theory | Validation methods | Spec verification vs user testing; internal review and stakeholder review |
| 30 min | Theory | AI-assisted validation | Use the specification as a checklist; simulate scenarios; identify missing edge cases |
| 30 min | Practice | Guided exercise | Run a validation session, classify findings and update the specification or backlog |

## Lesson 13 — Release and Final Presentation

**Duration:** 6h

**Goal**

Each student should prepare:

- Final validated prototype.
- Design tokens and variables.
- Relevant design documentation.
- Technical notes generated and reviewed with AI.
- Known limitations and open issues.
- Validation findings and decisions.
- Changelog.
- Suggested next steps or backlog. 
- Complete traceability chain from research to prototype.

**Central principle**

Release is not a handover at the end of design; it is the beginning of an ongoing collaboration and learning cycle.

**Macro topics**

- Modern handoff and designer–developer collaboration
- Design tokens as a shared language
- Creating focused documentation for development
- AI-assisted handoff and code collaboration
- Post-release iteration and closing the loop
- Final project presentations and course retrospective

| Duration | Type | Block | Content |
|---|---|---|---|
| 30 min | Theory | Opening and framing | Final-day objectives, presentation format and evaluation criteria |
| 30 min | Theory | Handoff today | From handoff as delivery to designer–developer co-pilotage |
| 30 min | Theory | Tokens as shared language | Tokens and variables as a bridge between Figma and code |
| 30 min | Theory | Documentation for developers | Targeted documentation versus exhaustive documentation; what developers need |
| 30 min | Theory | AI-assisted handoff | Generate documentation, annotations and technical notes; review AI output critically |
| 30 min | Theory | Designer as development co-pilot | Pair programming, reviewing generated code and collaborating during implementation |
| 30 min | Theory | Final project preparation | Complete the handoff package and presentation structure |
| 30 min | Practice | Project presentations — Part 1 | Students present the brief, research, synthesis and specification |
| 30 min | Practice | Project presentations — Part 1 |  |
| 30 min | Theory | Project presentations — Part 2 |  |
| 30 min | Practice | Project presentations — Part 2 |  |
| 30 min | Practice | Closing and retrospective | Post-release changes, closing the loop, review of the ten phases and course retrospective |
