# BriefReady

### Stop Guessing. Start Building with Clarity.

**BriefReady** is an AI-powered requirement clarification platform that transforms vague client messages into structured, actionable project briefs. It helps freelancers, developers, and teams understand project requirements before starting work.

<p align="center">
  <a href="https://brife-ready.vercel.app/">Live Demo</a> •
  <a href="https://github.com/ujjwalsharmaa2007/BrifeReady">GitHub Repository</a>
</p>

---

## Table of Contents

- [About the Project](#about-the-project)
- [Problem Statement](#problem-statement)
- [Our Solution](#our-solution)
- [Key Features](#key-features)
- [Round 2 Improvements](#round-2-improvements)
- [How It Works](#how-it-works)
- [System Architecture](#system-architecture)
- [Technology Stack](#technology-stack)
- [API Documentation](#api-documentation)
- [Installation and Setup](#installation-and-setup)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [PDF Export](#pdf-export)
- [Testing](#testing)
- [Deployment](#deployment)
- [Future Scope](#future-scope)
- [Team](#team)

---

## About the Project

Client requirements often arrive through informal chats, emails, or short messages. These messages may contain vague expectations, missing details, and undefined project boundaries.

BriefReady uses AI to analyse these messages and convert them into organised project briefs. It separates confirmed requirements from unclear and missing information, helping users clarify expectations before development begins.

**Our goal:** Reduce misunderstandings, prevent scope creep, and make project planning clearer.

## Problem Statement

A client might say:

> "I need a modern website for my business. It should be attractive and completed ASAP."

But several important details remain unanswered:

- What pages and features are required?
- What does "modern" actually mean?
- What is the expected timeline?
- Who will provide the content and assets?
- What is included in the project scope?
- What are the expected deliverables?

Without clarification, these assumptions can lead to rework, delays, and disagreements.

## Our Solution

BriefReady analyses the client's original message and organises requirements into three categories:

| Category | Meaning |
|---|---|
| **Confirmed** | Clearly stated requirements |
| **Unclear** | Vague, ambiguous, or contradictory requirements |
| **Missing** | Important information not provided by the client |

The platform then helps users generate a structured project brief and identify the questions that need clarification.

## Key Features

### 1. AI-Powered Requirement Analysis
Analyses client messages and identifies confirmed, unclear, and missing requirements.

### 2. Evidence Traceability
Connects extracted requirements to supporting phrases in the original client message, helping users verify where information came from.

### 3. Smart Clarification Prioritisation
Organises client clarification questions by importance so critical uncertainties can be addressed first.

### 4. Scope Boundary Checker
Identifies potential scope concerns, undefined expectations, open-ended requests, and hidden deliverables. It helps users establish clearer project boundaries.

### 5. Vague Term Detection
Highlights ambiguous expressions that may lead to different interpretations.

### 6. Editable Project Brief
Generates an organised brief that users can review and edit before sharing.

### 7. Deliverables Checklist
Converts project requirements into a structured checklist.

### 8. Client Questions
Generates relevant follow-up questions to help clarify incomplete requirements.

### 9. PDF Export
Allows users to export the generated project brief as a PDF for sharing and documentation.

---

## Round 2 Improvements

Three major improvements were implemented to make requirement clarification more reliable and useful.

### 1. Evidence Traceability
- Links extracted requirements to their original supporting phrases.
- Helps users verify AI-generated information.
- Avoids presenting unsupported text as original client evidence.
- Keeps missing requirements separate from source-backed information.

### 2. Smart Clarification Prioritisation
- Organises clarification questions according to importance.
- Helps users address critical uncertainties first.
- Makes client communication more focused and efficient.

### 3. Scope Boundary Checker
- Detects potentially undefined project expectations.
- Highlights open-ended requests and hidden deliverables.
- Identifies possible scope-related concerns.
- Helps users establish clearer project boundaries before development.

These improvements strengthen BriefReady's core purpose: making project requirements clearer, more traceable, and easier to act on.

---

## How It Works

```mermaid
flowchart TD
    A[Client Message] --> B[AI Requirement Analysis]
    B --> C[Confirmed Requirements]
    B --> D[Unclear Requirements]
    B --> E[Missing Requirements]
    B --> F[Scope Boundary Checker]
    C --> G[Evidence Traceability]
    D --> H[Prioritised Client Questions]
    E --> H
    F --> I[Scope Recommendations]
    G --> J[Structured Project Brief]
    H --> J
    I --> J
    J --> K[Edit and Review]
    K --> L[Export as PDF]
```

1. The user submits a client's message.
2. AI analyses the requirements.
3. The application identifies confirmed, unclear, and missing information.
4. Evidence Traceability helps verify extracted requirements.
5. The Scope Boundary Checker highlights potential scope concerns.
6. Clarification questions are prioritised.
7. A structured project brief is generated.
8. The user can edit, review, and export the brief as a PDF.

---

## System Architecture

```mermaid
flowchart TB
    U[User] --> UI[Next.js Frontend]
    UI --> API[Next.js API Routes]
    API --> AI[AI Processing]
    AI --> R[Requirement Classification]
    R --> E[Evidence Traceability]
    R --> S[Scope Boundary Checker]
    R --> Q[Clarification Prioritisation]
    E --> B[Project Brief]
    S --> B
    Q --> B
    B --> PDF[PDF Export]
    API --> DB[(Supabase)]
```

The application combines a Next.js frontend, server-side API routes, AI processing, and Supabase services.

---

## Technology Stack

| Category | Technology |
|---|---|
| Framework | Next.js |
| Frontend | React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| AI Integration | Groq, Google Gemini, OpenAI |
| Backend Services | Next.js API Routes |
| Database / Services | Supabase |
| Validation | Zod |
| PDF Generation | jsPDF |
| Icons | Lucide React |
| Deployment | Vercel |

---

## API Documentation

The following table describes the main application API routes and their responsibilities.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/analyze` | Analyses client messages, classifies requirements, and supports scope-related analysis. |
| POST | `/api/generate-brief` | Generates a structured project brief. |
| POST | `/api/generate-questions` | Generates clarification questions for unresolved requirements. |
| GET / POST | `/api/projects` | Retrieves or creates project records. |
| GET / PUT / DELETE | `/api/projects/[id]` | Retrieves, updates, or deletes a specific project. |

**Scope Boundary Checker:** Included as part of the requirement-analysis workflow. It is not presented as a separate API route.

---

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Supabase project
- At least one configured AI provider API key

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

Create a `.env.local` file using `.env.example` as the reference.

Add the required Supabase and AI provider credentials.

### 4. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## Environment Variables

Use the variable names provided in `.env.example`.

Common configuration includes:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side Supabase service key |
| `GROQ_API_KEY` | Groq API access |
| `GEMINI_API_KEY` | Google Gemini API access |
| `OPENAI_API_KEY` | OpenAI API access |

Keep secret keys in server-side environment variables. Never commit `.env.local` or expose private API keys publicly.

---

## Project Structure

```text
BrifeReady/
├── public/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── analyze/
│   │   │   ├── generate-brief/
│   │   │   ├── generate-questions/
│   │   │   └── projects/
│   │   ├── login/
│   │   ├── signup/
│   │   ├── projects/
│   │   └── settings/
│   ├── components/
│   └── ...
├── supabase/
├── .env.example
├── DEPLOY.md
├── package.json
├── next.config.ts
└── README.md
```

---

## PDF Export

BriefReady includes PDF export functionality for generated project briefs.

Users can export their reviewed briefs as PDF documents, making it easier to share project requirements and maintain project documentation.

---

## Testing

Recommended manual testing scenarios:

- Submit a clear client request.
- Submit a vague or incomplete request.
- Check confirmed, unclear, and missing classifications.
- Verify extracted evidence against the original message.
- Review clarification question prioritisation.
- Test the Scope Boundary Checker.
- Edit and review the generated project brief.
- Verify PDF export.
- Test project-related operations and authentication flows.

Available project scripts:

```bash
npm run lint
npm run build
```

---

## Deployment

BriefReady is deployed using Vercel.

**Live Website:** https://brife-ready.vercel.app/

To deploy your own instance:

1. Import the repository into Vercel.
2. Configure the required environment variables.
3. Connect the required Supabase project.
4. Deploy the application.
5. Verify the deployed application and its core workflows.

Refer to `DEPLOY.md` for project-specific deployment instructions.

---

## Future Scope

Potential future enhancements include:

- More project templates.
- Additional export formats.
- Client approval and feedback workflows.
- Improved collaboration features.
- Multi-language support.
- Integrations with project management platforms.

---

## Team

**Team Name: Code Matrix**

**Project:** BriefReady

**Hackathon:** CodeEncoders India 2026

---

## Acknowledgements

We would like to thank the organisers, mentors, and contributors of CodeEncoders India 2026 for providing the opportunity to build and improve BriefReady.

---

<p align="center">
  <strong>BriefReady — Stop Guessing. Start Building with Clarity.</strong>
</p>
