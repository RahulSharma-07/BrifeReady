# BriefReady
 
**Stop Guessing. Start Building with Clarity.**
 
BriefReady turns unstructured client messages into structured project briefs by separating what the client has **confirmed**, what is **unclear**, and what is **missing**.
 
![Next.js](https://img.shields.io/badge/Next.js_15-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white)
![Groq](https://img.shields.io/badge/Groq-F55036?style=flat-square)
![Gemini](https://img.shields.io/badge/Gemini-8E75B2?style=flat-square&logo=googlegemini&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=flat-square&logo=openai&logoColor=white)
 
**Repository:** https://github.com/RahulSharma-07/BrifeReady
 
> **Note:** the GitHub repository is spelled `BrifeReady`, while the product name is **BriefReady**.
 
---
 
## Table of Contents
 
- [About the Project](#about-the-project)
- [Problem Statement](#problem-statement)
- [Our Solution](#our-solution)
- [Key Features](#key-features)
- [How It Works](#how-it-works)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Project Structure](#project-structure)
- [Installation and Setup](#installation-and-setup)
- [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)
- [Database Structure](#database-structure)
- [AI Processing and Requirement Classification](#ai-processing-and-requirement-classification)
- [Authentication and User Access](#authentication-and-user-access)
- [Screenshots and Demo](#screenshots-and-demo)
- [Testing](#testing)
- [Deployment](#deployment)
- [Security and Privacy](#security-and-privacy)
- [Limitations](#limitations)
- [Future Scope](#future-scope)
- [Contributing](#contributing)
- [License](#license)
- [Acknowledgements and Team](#acknowledgements-and-team)
 
---
 
## About the Project
 
BriefReady is a web application for freelancers and small teams who receive project requests as informal chat messages or emails. A person pastes a client's message, and AI analyses it to produce a structured project brief.
 
The core idea: **BriefReady transforms unstructured client messages into structured, editable project briefs by identifying confirmed requirements, unclear requirements, and missing information.**
 
**Who it is for**
 
- Freelancers who start work from short, informal client messages.
- Small agencies and teams that need a shared understanding of scope before building.
- Anyone who wants a consistent list of follow-up questions to send back to a client.
 
## Problem Statement
 
Client requests often arrive like this:
 
> "I need a modern website for my bakery. People should be able to order online. ASAP!"
 
A request like this rarely defines:
 
- Which pages are required
- Which features are included
- Who provides content (text, images, logos)
- Deadlines
- Project scope
- Acceptance criteria and definition of done
 
Words such as "modern" and "ASAP" mean different things to different people. When assumptions fill the gaps, the usual results are communication gaps, scope creep, rework, delays, and mismatched expectations.
 
## Our Solution
 
BriefReady analyses the original message and sorts its content into three groups:
 
| | Meaning | Example from the bakery request |
|---|---|---|
| ✅ **Confirmed** | Explicitly stated by the client | Bakery website with online ordering |
| ⚠️ **Unclear** | Mentioned, but vague or ambiguous | "modern", "ASAP" |
| ❓ **Missing** | Important information not stated | Budget, payment method, delivery or pickup |
 
Confirmed items feed the project brief. Unclear and missing items become questions to send back to the client.
 
> The example above is the illustrative example used in the project's original README. It shows the intended classification, not a recorded output.
 
## Key Features
 
The status column reflects what could be verified from the repository's configuration files (`package.json`, `.env.example`). Items marked **Needs confirmation** have supporting dependencies or configuration but their UI/logic was not reviewed for this README.
 
| Feature | Status | Evidence / note |
|---|---|---|
| Client message analysis with AI | Core purpose of the project | AI SDKs for Groq, Gemini, and OpenAI are installed |
| Multi-provider AI with automatic fallback (Groq → Gemini → OpenAI) | Configured | Documented in `.env.example`; at least one key is required |
| Confirmed / Unclear / Missing classification | Core concept of the project | Described in the original README |
| Structured output validation | Needs confirmation | `zod` is a dependency |
| PDF export | Needs confirmation | `jspdf` is a dependency |
| Supabase integration (auth and/or storage) | Needs confirmation | `@supabase/supabase-js` and `@supabase/ssr` are dependencies; a `supabase/` folder exists |
| Editable brief, deliverables checklist, prioritized client questions | Needs confirmation | Not verified in code |
| Source-phrase evidence, vague-language and contradiction detection | Needs confirmation | Not verified in code |
| Copy to clipboard | Needs confirmation | Not verified in code |
| Guest access, project history | Needs confirmation | Not verified in code |
 
<!-- Before publishing: change every "Needs confirmation" row to either "Implemented" or move it into Future Scope. -->
 
## How It Works
 
```mermaid
flowchart LR
    A[Client message] --> B[AI analysis]
    B --> C[Confirmed]
    B --> D[Unclear]
    B --> E[Missing]
    C --> F[Project brief]
    D --> G[Questions for client]
    E --> G
```
 
1. The user pastes a client message.
2. The app sends it to an AI provider (Groq first, then Gemini, then OpenAI if earlier providers are not configured or fail).
3. The result is organised into confirmed, unclear, and missing items.
4. Confirmed items form the basis of the project brief; unclear and missing items become questions for the client.
 
## Technology Stack
 
Taken from `package.json`.
 
| Category | Technology | Version |
|---|---|---|
| Framework | Next.js | 15.3.3 |
| UI library | React / React DOM | ^19.0.0 |
| Language | TypeScript | ^5 |
| Styling | Tailwind CSS (+ `@tailwindcss/postcss`) | ^4 |
| UI primitives | Radix UI (dialog, dropdown-menu, label, separator, slot, tabs, toast, tooltip) | see `package.json` |
| Styling utilities | class-variance-authority, clsx, tailwind-merge | see `package.json` |
| Icons | lucide-react | ^0.469.0 |
| AI providers | `groq-sdk`, `@google/generative-ai`, `openai` | ^1.6.0 / ^0.21.0 / ^4.103.0 |
| Validation | zod | ^3.24.2 |
| Backend services | Supabase (`@supabase/supabase-js`, `@supabase/ssr`) | ^2.49.4 / ^0.6.1 |
| PDF generation | jsPDF | ^2.5.2 |
| Linting | ESLint + `eslint-config-next` | ^9 / 15.3.3 |
| Deployment config | Vercel (`vercel.json` present) | – |
 
## System Architecture
 
```mermaid
flowchart TB
    U[User in browser] --> UI[Next.js UI]
    UI --> API[Server-side code in the Next.js app]
    API --> V[Input and output validation]
    V --> G{AI provider}
    G -->|1st| GR[Groq]
    G -->|2nd| GE[Gemini]
    G -->|3rd| OA[OpenAI]
    API --> SB[(Supabase)]
```
 
> **Needs confirmation:** this diagram reflects the dependencies and environment variables in the repository. The exact routes, the place where validation runs, and which operations read or write Supabase should be checked against `src/` before publishing.
 
## Project Structure
 
Top-level contents of the repository:
 
```text
BrifeReady/
├── public/               # Static assets
├── src/                  # Application source code
├── supabase/             # Supabase-related files (contents to be documented)
├── .env.example          # Template for required environment variables
├── .gitignore
├── DEPLOY.md             # Deployment notes
├── README.md
├── eslint.config.mjs     # ESLint configuration
├── next.config.ts        # Next.js configuration
├── package.json
├── package-lock.json
├── postcss.config.mjs    # PostCSS / Tailwind configuration
├── tsconfig.json         # TypeScript configuration
├── tsconfig.tsbuildinfo  # TypeScript incremental build cache
└── vercel.json           # Vercel configuration
```
 
> **Needs confirmation:** the internals of `src/` and `supabase/` are not listed here because they were not reviewed. Add the real sub-folders (for example pages, components, library code, and migrations) once confirmed.
 
## Installation and Setup
 
**Prerequisites**
 
- Node.js (a version compatible with Next.js 15 and React 19)
- npm
- A Supabase project
- At least one AI provider API key (Groq, Gemini, or OpenAI)
 
**Steps**
 
```bash
# 1. Clone the repository
git clone https://github.com/RahulSharma-07/BrifeReady.git
cd BrifeReady
 
# 2. Install dependencies
npm install
 
# 3. Create your local environment file
cp .env.example .env.local
# then edit .env.local and fill in your values
 
# 4. Start the development server
npm run dev
```
 
Open http://localhost:3000 in your browser.
 
**Available scripts** (from `package.json`)
 
| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |
 
**Supabase setup:** the repository contains a `supabase/` folder. Follow the files inside it to create the required tables and policies. *(Document the exact steps here once confirmed.)*
 
## Environment Variables
 
Copy `.env.example` to `.env.local`. Never commit `.env.local`.
 
| Variable | Purpose | Required |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon (public) key | Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-side only) | Listed in `.env.example` |
| `GROQ_API_KEY` | Groq API key (first priority provider) | At least one AI key required |
| `GEMINI_API_KEY` | Google Gemini API key (second priority) | At least one AI key required |
| `OPENAI_API_KEY` | OpenAI API key (optional fallback) | At least one AI key required |
 
Where to get the credentials:
 
- **Supabase:** Dashboard → Project → Settings → API
- **Groq:** https://console.groq.com/keys
- **Gemini:** https://aistudio.google.com/app/apikey
- **OpenAI:** https://platform.openai.com/api-keys
 
Variables without the `NEXT_PUBLIC_` prefix are not exposed to the browser by Next.js and must stay server-side. In particular, keep `SUPABASE_SERVICE_ROLE_KEY` and all AI keys secret.
 
## API Documentation
 
> **Needs confirmation.** The backend route files under `src/` were not reviewed, so no endpoints are documented here rather than risk listing routes that do not exist.
 
Use this template for each route once verified:
 
| Field | Value |
|---|---|
| Method and URL | e.g. `POST /api/...` |
| Purpose | |
| Authentication | |
| Request body | |
| Response | |
| Validation rules | |
| Error responses | |
 
## Database Structure
 
> **Needs confirmation.** The `supabase/` folder exists, but its schema and migrations were not reviewed. Document the following from the actual SQL files:
>
> - Tables, columns, and data types
> - Primary and foreign keys
> - Row Level Security policies
> - How rows are tied to users
>
> Add a Mermaid `erDiagram` only after the schema is confirmed.
 
## AI Processing and Requirement Classification
 
BriefReady classifies content from the client's message into three categories:
 
- **Confirmed:** explicitly stated by the client.
- **Unclear:** mentioned but ambiguous, vague, or conflicting.
- **Missing:** important information that the client did not state.
 
Principles the project is built around:
 
- Confirmed and unclear items should point back to the client's original wording.
- Missing items must not carry invented source quotes.
- Assumptions must not be silently turned into facts; unknown information should stay "To be confirmed".
 
**Provider selection:** per `.env.example`, the app tries providers in the order Groq → Gemini → OpenAI and falls back to the next configured provider.
 
> **Needs confirmation:** the prompts, the output schema (zod), and the error handling for invalid AI output are in `src/` and should be summarised here after review.
 
## Authentication and User Access
 
Supabase client libraries (`@supabase/supabase-js`, `@supabase/ssr`) are installed, which indicates Supabase is used for authentication and/or data storage.
 
> **Needs confirmation:** whether guest access is supported, and whether sign-up, login, logout, password reset, saved projects, and project history are implemented. Do not list them as available until verified.
 
## Screenshots and Demo
 
No screenshot files were found at the repository root. The `public/` folder was not inspected. Add real images here once available, for example:
 
<!--
![Main application](public/screenshots/main.png)
-->
 
Suggested screenshots:
 
1. Main application
2. Client request input
3. AI analysis results (Confirmed / Unclear / Missing)
4. Project brief editor
5. Deliverables checklist and client questions
6. Login and signup
 
No live demo link is verified at this time.
 
## Testing
 
- The `package.json` has **no `test` script** and no testing framework in its dependencies, so automated tests are not currently set up.
- Linting is available with `npm run lint`.
 
Suggested manual test scenarios:
 
- A vague request (for example "Build a modern website quickly")
- A detailed request
- A request with missing information
- A request with contradictory requirements
- Empty input
- Invalid or malformed AI output
- Behaviour with each AI provider key removed, to check fallback
- Guest access and authentication (if implemented)
- Access to another user's saved project (if implemented)
 
## Deployment
 
The repository contains a `vercel.json` and a `DEPLOY.md`. Follow `DEPLOY.md` for the project's deployment notes.
 
General Vercel flow:
 
1. Import the GitHub repository into Vercel.
2. Add the environment variables from `.env.example` in the Vercel project settings.
3. Add your deployed URL to the allowed redirect/site URLs in Supabase, if authentication is used.
4. Deploy and test the production URL.
 
> **Needs confirmation:** reconcile the steps above with `DEPLOY.md` and `vercel.json`.
 
## Security and Privacy
 
Verified from the repository:
 
- `.env.example` instructs users never to commit `.env.local`.
- Secret keys (`SUPABASE_SERVICE_ROLE_KEY`, `GROQ_API_KEY`, `GEMINI_API_KEY`, `OPENAI_API_KEY`) have no `NEXT_PUBLIC_` prefix, so Next.js does not expose them to browser code.
 
Not yet verified (document only after review):
 
- Server-side input validation
- Supabase Row Level Security
- User-specific project access
- Error handling
 
Client messages are sent to third-party AI providers for analysis. Avoid pasting confidential information you are not permitted to share.
 
## Limitations
 
- AI-generated briefs can be wrong or incomplete and should be reviewed by a person.
- Results depend on the availability and limits of the configured AI provider(s).
- Automated tests are not set up.
- Input-size limits, guest data persistence, and supported export formats still need to be documented after code review.
 
## Future Scope
 
These are ideas, not current features:
 
- Additional export formats (for example DOCX)
- Multiple project templates
- Improved requirement classification and contradiction detection
- Client approval workflow
- Multi-language support
- Collaboration on projects
- Integrations with communication platforms
- Automated test suite
 
## Contributing
 
1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes.
4. Run `npm run lint` and `npm run build`, and test the affected flows manually.
5. Commit and push your branch.
6. Open a pull request describing your changes.
 
## License
 
No license file is currently provided. Please contact the repository owner for permission before reusing this project.
 
## Acknowledgements and Team
 
- Repository owner: [RahulSharma-07](https://github.com/RahulSharma-07)
 
Additional acknowledgements and team members can be added here.
 
