# BriefReady

### Stop Guessing. Start Building with Clarity.

**BriefReady** is an AI-powered requirement clarification platform that transforms vague client messages into structured, actionable project briefs.

Designed for freelancers, developers, and teams, BriefReady helps identify unclear expectations, missing information, potential scope concerns, and important clarification questions before development begins.

<p align="center">
  <a href="https://brife-ready.vercel.app/">Live Demo</a> •
  <a href="https://github.com/ujjwalsharmaa2007/BrifeReady">GitHub Repository</a>
</p>

---

## Table of Contents

- [About the Project](#about-the-project)
- [The Problem](#the-problem)
- [Our Solution](#our-solution)
- [Key Features](#key-features)
- [Round 2: Implemented Enhancements](#round-2-implemented-enhancements)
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

Client requirements frequently arrive through informal conversations, emails, or short messages. These communications often contain ambiguous expectations, incomplete details, and undefined project boundaries.

Misunderstandings at the requirement stage can result in unnecessary revisions, delayed deliveries, scope creep, and disagreements between clients and developers.

BriefReady addresses this challenge by using AI to analyse client messages and organise their requirements into a structured format.

It helps users distinguish between confirmed information, unclear expectations, and missing details while providing tools to clarify and document project requirements.

**Our mission:** Make project requirements understandable, traceable, and actionable before development starts.

## The Problem

Consider a client request:

> "I need a modern website for my business. It should look attractive and be completed ASAP."

Although the request sounds straightforward, several important questions remain unanswered:

- What pages and functionalities are required?
- What does "modern" mean to the client?
- What is the expected delivery timeline?
- Who will provide the content and design assets?
- What exactly is included in the project scope?
- What deliverables are expected?

Without proper clarification, developers are forced to make assumptions that can eventually lead to project complications.

## Our Solution

BriefReady analyses the original client message and categorises the extracted information into three groups:

| Category | Description |
|---|---|
| **Confirmed** | Requirements explicitly supported by the client's message. |
| **Unclear** | Vague, ambiguous, or potentially contradictory expectations. |
| **Missing** | Important project information that the client has not provided. |

Beyond identifying these requirements, BriefReady provides evidence traceability, clarification prioritisation, and scope boundary analysis.

The result is a structured project brief that users can review, edit, and export.

## Key Features

### 1. AI-Powered Requirement Analysis
Analyses client messages and identifies confirmed, unclear, and missing requirements.

### 2. Evidence Traceability
Connects extracted requirements to supporting phrases in the original client message, allowing users to verify the information behind AI-generated results.

### 3. Smart Clarification Prioritisation
Organises clarification questions by importance, helping users address critical uncertainties first.

### 4. Scope Boundary Checker
Identifies potential scope concerns, undefined expectations, open-ended requests, and hidden deliverables to help establish clearer project boundaries.

### 5. Vague Term Detection
Highlights ambiguous expressions that could result in different interpretations between clients and developers.

### 6. Editable Project Brief
Generates a structured project brief that users can review and modify before sharing.

### 7. Deliverables Checklist
Converts project requirements into an organised checklist for tracking expected deliverables.

### 8. Client Questions
Generates relevant follow-up questions to help resolve incomplete requirements and clarify project expectations.

### 9. PDF Export
Exports reviewed project briefs as PDF documents for sharing and documentation.

### 10. Project Management
Supports project-related operations, allowing users to retrieve, create, update, and delete project records.

---

## Round 2: Implemented Enhancements

Round 2 introduced three major enhancements that are now implemented as part of BriefReady.

### 1. Evidence Traceability

Helps users understand where extracted requirements originate.

- Links extracted requirements to supporting phrases in the original client message.
- Makes AI-generated information easier to verify.
- Avoids presenting unsupported information as original client evidence.
- Separates missing information from source-backed requirements.

**Impact:** Improves transparency and helps users validate AI-generated analysis.

### 2. Smart Clarification Prioritisation

Not every unanswered question has the same importance.

- Organises clarification questions according to priority.
- Helps identify critical uncertainties.
- Encourages users to resolve important questions before less significant details.
- Makes client communication more focused.

**Impact:** Helps users spend time resolving the most important requirement gaps first.

### 3. Scope Boundary Checker

Undefined expectations can become additional work that was never originally discussed.

- Identifies potential scope-related concerns.
- Highlights open-ended requests and undefined expectations.
- Helps identify possible hidden deliverables.
- Supports clearer project boundaries before development begins.

**Impact:** Helps freelancers and development teams identify potential scope creep earlier.

**These three enhancements are implemented features of the current application, not planned or upcoming functionality.**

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

### Workflow

1. **Input:** The user submits the original client message.
2. **Analysis:** AI processes the message and extracts relevant requirements.
3. **Classification:** Requirements are organised into confirmed, unclear, and missing categories.
4. **Verification:** Evidence Traceability connects extracted information to the original message.
5. **Scope Analysis:** The Scope Boundary Checker identifies potential project boundary concerns.
6. **Clarification:** Follow-up questions are organised by priority.
7. **Brief Generation:** The application generates a structured project brief.
8. **Finalisation:** Users edit, review, and export the completed brief.

---

## System Architecture

```mermaid
flowchart TB
    U[User] --> UI[Next.js Frontend]

    UI --> API[Next.js API Routes]

    API --> AI[AI Processing Layer]

    AI --> R[Requirement Classification]

    R --> C[Confirmed Requirements]
    R --> UC[Unclear Requirements]
    R --> M[Missing Requirements]

    R --> E[Evidence Traceability]
    R --> S[Scope Boundary Checker]
    R --> Q[Clarification Prioritisation]

    C --> B[Project Brief]
    UC --> B
    M --> B
    E --> B
    S --> B
    Q --> B

    B --> PDF[PDF Export]

    API --> DB[(Supabase)]
```

### Architecture Overview

BriefReady follows a Next.js-based application architecture.

- **Frontend:** Provides the user interface for submitting messages, viewing analysis, and editing project briefs.
- **API Layer:** Handles application requests and coordinates backend operations.
- **AI Processing:** Analyses client messages and supports requirement classification and clarification workflows.
- **Supabase:** Provides database and backend services.
- **PDF Generation:** Converts reviewed project briefs into shareable PDF documents.

---

## Technology Stack

| Category | Technology |
|---|---|
| Framework | Next.js |
| Frontend | React |
| Programming Language | TypeScript |
| Styling | Tailwind CSS |
| AI Integration | Groq, Google Gemini, OpenAI |
| Backend | Next.js API Routes |
| Database and Services | Supabase |
| Validation | Zod |
| PDF Generation | jsPDF |
| Icons | Lucide React |
| Deployment | Vercel |

---

## API Documentation

BriefReady uses Next.js API routes to handle requirement analysis, project brief generation, clarification questions, and project management.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/analyze` | Analyses client messages, classifies requirements, and supports scope-related analysis. |
| POST | `/api/generate-brief` | Generates a structured project brief. |
| POST | `/api/generate-questions` | Generates clarification questions for unresolved requirements. |
| GET / POST | `/api/projects` | Retrieves or creates project records. |
| GET / PUT / DELETE | `/api/projects/[id]` | Retrieves, updates, or deletes a specific project. |

**Important:** The Scope Boundary Checker is integrated into the existing requirement-analysis workflow. It is not a separate API endpoint.

---

## Installation and Setup

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git
- A Supabase project
- At least one supported AI provider API key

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

Create a `.env.local` file in the project root.

Use `.env.example` as the reference for the required configuration.

Add your Supabase credentials and the API key for your selected AI provider.

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Visit:

```text
http://localhost:3000
```

---

## Environment Variables

The application uses environment variables for Supabase connectivity and AI provider integration.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public anon key. |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side Supabase service key. |
| `GROQ_API_KEY` | Groq API access. |
| `GEMINI_API_KEY` | Google Gemini API access. |
| `OPENAI_API_KEY` | OpenAI API access. |

Refer to `.env.example` for the exact configuration used by the project.

**Security:** Never commit `.env.local` or expose private API keys in frontend code or public repositories.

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

*This is a high-level representation of the project structure.*

---

## PDF Export

BriefReady includes PDF export functionality for generated project briefs.

Users can export their reviewed project documentation as PDF files, making it easier to:

- Share requirements with clients.
- Maintain project documentation.
- Keep a record of agreed expectations.
- Reference project deliverables during development.

---

## Testing

The following scenarios can be used to verify the application's core workflows.

| Test Scenario | Expected Behaviour |
|---|---|
| Clear client request | Identifies explicitly stated requirements. |
| Vague client request | Highlights unclear expectations. |
| Incomplete client request | Identifies missing information. |
| Evidence verification | Connects extracted requirements to original text. |
| Clarification prioritisation | Organises questions by importance. |
| Scope boundary analysis | Highlights potential scope concerns. |
| Brief editing | Allows users to review and modify the generated brief. |
| PDF export | Generates a shareable project document. |
| Project operations | Tests project creation, retrieval, updates, and deletion. |
| Authentication | Tests the application's authentication workflows. |

### Available Scripts

```bash
npm run lint
npm run build
```

---

## Deployment

BriefReady is deployed using Vercel.

**Live Application:** https://brife-ready.vercel.app/

### Deploy Your Own Instance

1. Import the GitHub repository into Vercel.
2. Configure the required environment variables.
3. Connect the required Supabase project.
4. Deploy the application.
5. Verify the application's core workflows.

For project-specific deployment instructions, refer to `DEPLOY.md`.

---

## Future Scope

Although the core requirement clarification workflow and Round 2 enhancements have been implemented, BriefReady has opportunities for further development.

Potential future enhancements include:

- **Advanced Project Templates:** Predefined templates for different project types and industries.
- **Additional Export Formats:** Support for formats beyond PDF.
- **Client Collaboration:** Client approval, feedback, and review workflows.
- **Team Collaboration:** Improved multi-user project management.
- **Multi-language Support:** Requirement analysis across multiple languages.
- **Platform Integrations:** Connections with external project management tools.

These are potential future enhancements and are separate from the features already available in the current application.

---

## Team

**Team Name:** Code Matrix

**Project Name:** BriefReady

**Hackathon:** CodeEncoders India 2026

---

## Acknowledgements

We sincerely thank the organisers, mentors, and contributors of **CodeEncoders India 2026** for providing the opportunity to build, improve, and present BriefReady.

---

<p align="center">
  <strong>BriefReady — Stop Guessing. Start Building with Clarity.</strong>
</p>
