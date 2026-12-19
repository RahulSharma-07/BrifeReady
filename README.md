# BriefReady
### Stop Guessing. Start Building with Clarity.

<p align="center">
  <strong>Clarity before creation.</strong>
  <br/>
  Turn unclear client requests into structured, actionable project briefs.
</p>

<p align="center">
  <a href="https://brife-ready.vercel.app/"><strong>Live Demo</strong></a>
  &nbsp; · &nbsp;
  <a href="https://github.com/ujjwalsharmaa2007/BrifeReady"><strong>GitHub Repository</strong></a>
</p>

---

## Overview

**BriefReady** is an AI-powered requirement clarification platform designed for freelancers, developers and small creative teams.

It transforms unstructured client messages into organised project information, helping users understand what has been confirmed, what remains unclear and what information is missing before starting a project.

Instead of making assumptions about client expectations, BriefReady helps users establish clarity through requirement analysis, evidence verification, prioritised clarification questions and scope boundary identification.

**The goal is simple: better understanding before better building.**

---

## The Problem

A client says:

> "I need a modern website for my clothing brand with payment integration. Make it simple and deliver it ASAP."

This sounds like a clear request, but several questions remain:

- What does modern actually mean?
- Which pages and functionalities are required?
- Which payment methods should be supported?
- What is the actual delivery deadline?
- Who will provide the content and images?
- What happens if additional features are requested?

Unclear requirements can lead to miscommunication, unnecessary revisions, project delays and scope creep.

## Our Solution

BriefReady converts these vague requests into structured information that freelancers can review and use for better project planning.

| Requirement category | Purpose |
|---|---|
| Confirmed | Identifies explicitly stated requirements. |
| Unclear | Highlights vague or ambiguous expectations. |
| Missing | Identifies important information not provided. |

The platform then helps users verify source evidence, prioritise questions, identify scope concerns and generate an actionable project brief.

---

## How It Works

```mermaid
flowchart TD
    A(["Original Client Message"])
    B["Submit Request"]
    C["AI Requirement Analysis"]

    D["Confirmed"]
    E["Unclear"]
    F["Missing"]

    G["Evidence Traceability"]
    H["Smart Clarification Prioritisation"]
    I["Scope Boundary Checker"]

    J["Structured Project Brief"]
    K["Deliverables Checklist"]
    L["Client Clarification Questions"]
    M(["User Review and Project Planning"])

    A --> B --> C
    C --> D
    C --> E
    C --> F

    D --> G
    E --> G

    E --> H
    F --> H

    D --> I
    E --> I

    G --> J
    H --> L
    I --> M
    J --> K
    L --> M
    K --> M

    style A fill:#27187E,color:#fff
    style C fill:#E9E7FF,color:#17132D
    style M fill:#27187E,color:#fff
```

---

## Core Features

### 01 — Requirement Clarity

AI-powered analysis separates client requirements into Confirmed, Unclear and Missing categories.

### 02 — Evidence Traceability

Connects extracted requirements to their supporting phrases in the original client message.

- Verifies source phrases against the original request.
- Preserves original wording.
- Handles case and word-boundary differences.
- Avoids presenting fabricated quotations as evidence.
- Indicates when source evidence cannot be verified.

### 03 — Smart Clarification Prioritisation

Organises clarification questions according to their importance, helping users address critical project uncertainties first.

### 04 — Scope Boundary Checker

Identifies potentially risky or undefined expectations, including open-ended requests, unclear timelines and hidden deliverables.

It also helps users understand where project boundaries may need to be clarified.

### 05 — Vague-Term Detection

Highlights expressions such as "modern", "simple", "premium" and "ASAP" that may have different interpretations.

### 06 — Contradiction Identification

Helps identify conflicting instructions within client requirements.

### 07 — Editable Project Brief

Generates a structured project brief based on confirmed requirements, allowing users to review and edit the information.

### 08 — Deliverables Checklist

Organises expected project deliverables into a clear checklist.

### 09 — Client Questions

Generates prioritised questions that freelancers can use to clarify client expectations.

### 10 — PDF Export

Allows users to export project briefs into shareable PDF documents.

### 11 — Project Management

Supports saving and managing project information through the application's project management functionality.

---

# Three Major Round 2 Improvements

Three major improvements strengthened the product's requirement analysis and planning capabilities.

## 1. Evidence Traceability

**From AI-generated results to verifiable source evidence.**

Evidence Traceability connects extracted requirements to the original phrases that support them.

It helps users distinguish between information explicitly provided by a client and information that still needs clarification.

**Key contribution:** Greater transparency and confidence in requirement classification.

## 2. Smart Clarification Prioritisation

**Not every unanswered question has equal importance.**

This improvement helps organise clarification questions according to their relevance and importance to project planning.

It allows freelancers to focus on critical uncertainties instead of treating every question equally.

**Key contribution:** More organised and effective client communication.

## 3. Scope Boundary Checker

**Identifying potential scope problems before work begins.**

This improvement helps detect undefined expectations and potentially additional work within client requests.

It highlights possible scope risks and supports clearer discussions about project boundaries.

**Key contribution:** Better-defined deliverables and reduced scope-related misunderstandings.

---

## System Architecture

BriefReady follows a web application architecture consisting of a Next.js frontend, server-side API routes, AI integrations and Supabase services.

```mermaid
flowchart TB
    USER["User"] --> FRONT["Next.js Frontend"]

    FRONT --> API["Next.js API Routes"]

    API --> VALID["Input Validation"]
    VALID --> AI["AI Provider Integration"]

    AI --> ANALYSIS["Requirement Analysis"]

    ANALYSIS --> CLASS["Requirement Classification"]

    CLASS --> EVIDENCE["Evidence Traceability"]
    CLASS --> PRIORITY["Clarification Prioritisation"]
    CLASS --> SCOPE["Scope Boundary Checker"]

    EVIDENCE --> RESULT["Structured Results"]
    PRIORITY --> RESULT
    SCOPE --> RESULT

    API <--> DB[("Supabase")]

    RESULT --> BRIEF["Project Brief"]
    RESULT --> QUESTIONS["Client Questions"]
    RESULT --> CHECKLIST["Deliverables Checklist"]

    BRIEF --> FRONT
    QUESTIONS --> FRONT
    CHECKLIST --> FRONT

    style USER fill:#27187E,color:#fff
    style RESULT fill:#27187E,color:#fff
    style DB fill:#E9E7FF,color:#17132D
```

*This is a high-level logical architecture. The actual API execution and provider fallback sequence are defined by the source code.*

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend Framework | Next.js |
| UI Library | React |
| Programming Language | TypeScript |
| Styling | Tailwind CSS |
| Backend | Next.js API Routes |
| AI Integration | Groq, Google Gemini, OpenAI |
| AI Models | Provider-configured language models |
| Database | Supabase |
| Validation | Zod |
| PDF Generation | jsPDF |
| Icons | Lucide React |
| Deployment | Vercel |

---

## Project Structure

```text
BrifeReady/
│
├── public/
│
├── src/
│   └── app/
│       └── api/
│           ├── analyze/
│           ├── generate-brief/
│           ├── generate-questions/
│           └── projects/
│
├── supabase/
│   └── schema.sql
│
├── .env.example
├── .gitignore
├── DEPLOY.md
├── README.md
├── package.json
├── next.config.ts
├── tsconfig.json
└── vercel.json
```

---

## API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/api/analyze` | POST | Analyse client requirements |
| `/api/generate-brief` | POST | Generate project briefs |
| `/api/generate-questions` | POST | Generate clarification questions |
| `/api/projects` | GET | Retrieve projects |
| `/api/projects` | POST | Create projects |
| `/api/projects/[id]` | GET | Retrieve a project |
| `/api/projects/[id]` | PATCH | Update a project |
| `/api/projects/[id]` | DELETE | Delete a project |

---

## Getting Started

### Prerequisites

- Node.js 20.9 or later.
- npm.
- Supabase project.
- Required AI provider API credentials.

### 1. Clone the repository

```bash
git clone https://github.com/ujjwalsharmaa2007/BrifeReady.git
cd BrifeReady
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a local environment file:

```bash
cp .env.example .env.local
```

Add the required credentials from your Supabase and AI provider configurations.

### 4. Start the development server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build the application |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

---

## Screenshots

Add screenshots of the actual final product in a `screenshots/` directory.

Suggested layout:

```text
screenshots/
├── landing.png
├── analysis.png
├── evidence-traceability.png
├── prioritisation.png
├── scope-checker.png
├── project-brief.png
└── deliverables.png
```

Example:

```md
![BriefReady Dashboard](screenshots/landing.png)
```

Use actual application screenshots rather than illustrative images.

---

## Testing and Validation

Development validation has included:

- Evidence-matching helper assertions.
- Word-boundary verification.
- Handling of unavailable source evidence.
- Missing requirement validation.
- Production build verification.
- Git diff whitespace validation.

The Evidence Traceability changes passed their recorded focused helper assertions and production build checks.

Further end-to-end testing can strengthen coverage across all product workflows.

---

## Security and Privacy

- API credentials are managed using environment variables.
- Secret keys should remain server-side.
- Local environment files should not be committed.
- Supabase manages project-related data.
- Database access policies should be maintained and verified.
- Client messages may be processed through external AI providers.

Users should avoid submitting confidential information they are not authorised to share.

---

## Future Scope

Potential future enhancements include:

- Advanced project templates.
- Client approval and feedback workflows.
- Freelancer-client collaboration.
- Email and messaging integrations.
- Additional export formats.
- Multi-language support.
- Expanded project analytics.

The three Round 2 improvements are part of the completed development work, not future proposals.

---

## Live Project

<details>
<summary><strong>Project Links</strong></summary>

- **Live Application:** https://brife-ready.vercel.app/
- **GitHub Repository:** https://github.com/ujjwalsharmaa2007/BrifeReady
- **Original Repository:** https://github.com/RahulSharma-07/BrifeReady

</details>

---

## Team

**Team Code Matrix**

BriefReady was developed as a collaborative hackathon project.

We would like to thank the hackathon organisers, mentors and everyone who supported the project throughout development.

---

<p align="center">
  <strong>BriefReady</strong>
  <br/>
  Clarity before creation.
  <br/><br/>
  <a href="https://brife-ready.vercel.app/">Explore the Live Product</a>
</p>
