# BriefReady
### Stop Guessing. Start Building with Clarity.

BriefReady is an AI-powered platform that transforms unstructured client messages into structured, actionable project briefs. It helps freelancers and small teams identify what a client has confirmed, what remains unclear, and what information is missing before work begins.

By organising client requirements into clear categories, generating project briefs, preparing deliverables checklists and suggesting clarification questions, BriefReady aims to reduce miscommunication, unnecessary revisions and scope-related misunderstandings.

**Repository:** https://github.com/RahulSharma-07/BrifeReady

> Note: The GitHub repository is named `BrifeReady`, while the product name is **BriefReady**.

---

## Table of Contents

1. About the Project
2. Problem Statement
3. Our Solution
4. Key Features
5. How It Works
6. Technology Stack
7. System Architecture
8. Project Structure
9. Installation and Setup
10. Environment Variables
11. API Documentation
12. Database Structure
13. AI Processing and Requirement Classification
14. Authentication and User Access
15. Screenshots and Demo
16. Testing and Validation
17. Deployment
18. Security and Privacy
19. Limitations
20. Future Scope
21. Contributing
22. License
23. Acknowledgements and Team

---

## 1. About the Project

Freelancers and small teams frequently receive project requirements through informal emails, chat messages and short conversations. These requests often contain incomplete information, ambiguous expectations and undefined deliverables.

BriefReady helps organise these requests before project execution begins.

Users can provide a client's original message, which is analysed by AI and organised into three categories:

- **Confirmed:** Requirements explicitly stated by the client.
- **Unclear:** Requirements that are mentioned but vague, ambiguous or open to interpretation.
- **Missing:** Important information that has not been provided.

The analysis forms the basis for a structured project brief, a deliverables checklist and clarification questions that users can review and share with clients.

### Intended Users

- Freelancers handling projects through informal client communication.
- Independent designers, developers and creative professionals.
- Small agencies and project teams.
- Professionals who want clearer project expectations before starting work.

---

## 2. Problem Statement

Client requests often arrive in an informal format, such as:

> "I need a modern website for my bakery. People should be able to order online. ASAP!"

Although this message communicates a general idea, it leaves several important details unanswered:

- Which pages are required?
- What features should the website include?
- Who will provide the text, images and branding assets?
- What is the actual project deadline?
- What is the expected budget?
- What are the acceptance criteria?

Words such as "modern", "simple" and "ASAP" can have different meanings for different people.

When freelancers make assumptions instead of clarifying these details, projects can experience miscommunication, repeated revisions, delays and scope creep.

BriefReady addresses this problem by helping users identify unclear and missing information before committing to project execution.

---

## 3. Our Solution

BriefReady converts unstructured client requests into organised project information.

| Category | Meaning | Bakery website example |
|---|---|---|
| Confirmed | Explicitly stated by the client | Bakery website with online ordering |
| Unclear | Mentioned but not sufficiently defined | "Modern" design and "ASAP" deadline |
| Missing | Important information not provided | Budget, required pages and payment details |

Confirmed requirements form the basis of the project brief, while unclear and missing requirements help generate clarification questions.

The aim is not to replace communication between freelancers and clients, but to make that communication more structured and effective.

---

## 4. Key Features

BriefReady is designed around the following core capabilities:

### 4.1 Client Message Analysis
Accepts an original client request and processes it through an AI-powered backend.

### 4.2 Requirement Classification
Organises extracted requirements into Confirmed, Unclear and Missing categories.

### 4.3 Structured Project Brief
Converts the analysed information into a more organised project description.

### 4.4 Deliverables Checklist
Organises expected project deliverables into a checklist for easier review.

### 4.5 Clarification Question Generation
Suggests questions that freelancers can ask clients to resolve incomplete or ambiguous requirements.

### 4.6 Project Management
Provides backend API functionality for creating, retrieving, updating and deleting project records.

### Development Improvements

The following improvements are part of the planned development direction for subsequent rounds. They should not be considered completed until implemented and tested:

- **Evidence Traceability:** Connect extracted requirements to the exact phrases in the original client message.
- **Smart Clarification Prioritisation:** Rank questions according to their impact on project planning and execution.
- **Scope Boundary Checker:** Identify potentially additional or undefined work that may lead to scope expansion.

---

## 5. How It Works

The intended user workflow is:

1. The user pastes a client's original message.
2. The application sends the request to its backend.
3. The backend processes the request using the configured AI provider.
4. Requirements are organised into Confirmed, Unclear and Missing categories.
5. The analysed information is used to prepare a structured project brief.
6. A deliverables checklist and clarification questions are generated.
7. The user reviews the generated information and communicates with the client.

```mermaid
flowchart TD
    A[Client Message] --> B[Next.js Application]
    B --> C[Backend API]
    C --> D[AI Requirement Analysis]
    D --> E[Confirmed Requirements]
    D --> F[Unclear Requirements]
    D --> G[Missing Information]
    E --> H[Structured Project Brief]
    F --> I[Clarification Questions]
    G --> I
    H --> J[User Review]
    I --> J
```

The generated output is intended to support human review. Users should verify the analysis before making project commitments.

---

## 6. Technology Stack

The following technologies and libraries are included in the project configuration.

| Category | Technology | Purpose |
|---|---|---|
| Framework | Next.js 16 | Application framework |
| Frontend | React 19 | User interface |
| Language | TypeScript 5 | Type-safe development |
| Styling | Tailwind CSS 4 | Interface styling |
| UI Components | Custom React components | Interface components |
| Icons | Lucide React | Icons |
| Backend | Node.js and Next.js API Routes | Server-side operations |
| Primary AI Provider | Groq API | AI processing |
| AI Model | Llama 3.1 | Requirement analysis and generation |
| Alternative AI Provider | OpenAI API | Alternative AI processing |
| Database | Supabase | Database and backend services |
| Validation | Zod | Data validation |
| PDF Library | jsPDF | PDF generation support |
| Deployment Configuration | Vercel | Deployment configuration |

### Why Groq and OpenAI?

During development, the team initially explored Gemini API integration. However, the integration was not working reliably.

The team therefore adopted Groq with the Llama 3.1 model as the primary AI provider and configured OpenAI as an alternative provider.

The application is designed to switch to OpenAI when the Groq API usage limit is reached, helping maintain AI functionality.

---

## 7. System Architecture

BriefReady follows a web application architecture in which the frontend communicates with server-side API routes. The backend handles request processing, AI provider communication, validation and project data operations.

```mermaid
flowchart TD
    U[User] --> F[Next.js Frontend]
    F --> API[Next.js API Routes]
    API --> V[Input and Output Validation]
    V --> G[Groq API - Primary]
    G -->|Usage Limit Reached| O[OpenAI API - Alternative]
    API --> DB[(Supabase Database)]
    API --> F
```

### Main Components

**Frontend:** Built using Next.js, React, TypeScript and Tailwind CSS. It provides the user interface for submitting client messages and reviewing project information.

**Backend:** Next.js API routes handle analysis requests, brief generation, question generation and project data operations.

**AI Processing:** Groq is the primary provider using Llama 3.1. OpenAI is configured as an alternative when the Groq usage limit is reached.

**Database:** Supabase stores project-related information and user profile records according to the database schema.

---

## 8. Project Structure

The repository contains the following main directories and configuration files:

```text
BrifeReady/
├── public/
├── src/
│   └── app/
│       └── api/
│           ├── analyze/
│           ├── generate-brief/
│           ├── generate-questions/
│           └── projects/
├── supabase/
│   └── schema.sql
├── .env.example
├── .gitignore
├── DEPLOY.md
├── README.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── tsconfig.json
└── vercel.json
```

The `src` directory contains application source code and API routes. The `supabase` directory contains database-related files, while the root directory contains project configuration and setup instructions.

---

## 9. Installation and Setup

### Prerequisites

- Node.js 20.9 or later.
- npm.
- A Supabase project.
- A Groq API key.
- An OpenAI API key for the alternative provider.

### Step 1: Clone the repository

```bash
git clone https://github.com/RahulSharma-07/BrifeReady.git
cd BrifeReady
```

### Step 2: Install dependencies

```bash
npm install
```

### Step 3: Configure environment variables

Create a local environment file:

```bash
cp .env.example .env.local
```

Add the required credentials to `.env.local`.

### Step 4: Start the development server

```bash
npm run dev
```

Open the application at:

```text
http://localhost:3000
```

### Available Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint |

For database setup, refer to the SQL files in the `supabase` directory.

---

## 10. Environment Variables

The project uses environment variables to configure external services and API credentials.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public anonymous key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side Supabase service key |
| `GROQ_API_KEY` | Groq API credential |
| `OPENAI_API_KEY` | OpenAI API credential |

The application uses Groq as its primary AI provider and OpenAI as its alternative provider.

### Important Security Note

- Never commit `.env.local` to GitHub.
- Keep AI API keys on the server side.
- Do not expose secret keys through frontend code.
- Use the `.env.example` file as a template without including actual credentials.

---

## 11. API Documentation

The application uses Next.js API routes to handle backend operations.

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/analyze` | POST | Analyses the original client message and processes requirement classification. |
| `/api/generate-brief` | POST | Handles project brief generation. |
| `/api/generate-questions` | POST | Handles clarification question generation. |
| `/api/projects` | GET | Retrieves project records. |
| `/api/projects` | POST | Creates a project record. |
| `/api/projects/[id]` | GET | Retrieves a project by ID. |
| `/api/projects/[id]` | PATCH | Updates a project record. |
| `/api/projects/[id]` | DELETE | Deletes a project record. |

### Request Validation

The analysis endpoint validates the original request before processing it. The input validation rules include a minimum length of 10 characters and a maximum length of 5,000 characters.

Zod is included in the project for structured data validation.

The exact request and response schemas should be taken from the corresponding API route implementations.

---

## 12. Database Structure

BriefReady uses Supabase for project-related data storage.

The repository's database schema defines two main tables:

### Profiles

Stores user profile information.

| Column | Description |
|---|---|
| `id` | User UUID and primary key |
| `full_name` | User's full name |
| `email` | User's email address |
| `created_at` | Profile creation timestamp |

### Projects

Stores project information and generated analysis.

| Column | Description |
|---|---|
| `id` | Project UUID and primary key |
| `user_id` | Associated user UUID |
| `project_title` | Project title |
| `original_request` | Original client message |
| `analysis_result` | Structured AI analysis in JSONB format |
| `project_brief` | Generated project brief in JSONB format |
| `deliverables` | Deliverables data in JSONB format |
| `client_questions` | Generated clarification questions in JSONB format |
| `created_at` | Project creation timestamp |
| `updated_at` | Last update timestamp |

### Relationship

One user can have multiple projects.

```mermaid
erDiagram
    PROFILES ||--o{ PROJECTS : owns
    PROFILES {
        uuid id PK
        string full_name
        string email
        timestamp created_at
    }
    PROJECTS {
        uuid id PK
        uuid user_id FK
        string project_title
        string original_request
        jsonb analysis_result
        jsonb project_brief
        jsonb deliverables
        jsonb client_questions
        timestamp created_at
        timestamp updated_at
    }
```

The schema also includes database triggers and Row Level Security policies. Their effectiveness should be verified in the deployed Supabase project.

---

## 13. AI Processing and Requirement Classification

AI processing is one of the central components of BriefReady.

### Requirement Categories

**Confirmed:** Information explicitly stated by the client.

**Unclear:** Information that is mentioned but requires further explanation.

**Missing:** Important project details that have not been supplied.

### AI Provider Strategy

The current provider strategy is:

1. Groq API with Llama 3.1 is the primary provider.
2. OpenAI API is configured as the alternative provider.
3. When the Groq API usage limit is reached, the application switches to OpenAI.

Gemini was explored during development but was not continued because its integration was not working reliably.

### Structured Processing

The backend processes AI responses and uses validation to help maintain the expected data structure.

The generated analysis should be reviewed by the user. AI-generated results may require corrections, especially when client requests are vague or incomplete.

---

## 14. Authentication and User Access

Supabase client libraries are included in the project configuration.

The database schema defines user profiles associated with Supabase authentication users and project records associated with user IDs.

Authentication flows and access permissions should be evaluated against the deployed application before relying on them for production use.

---

## 15. Screenshots and Demo

The application interface is designed to provide a simple workflow for submitting client messages and reviewing the generated project information.

Suggested screenshots to include:

1. Main application dashboard.
2. Client message input.
3. Confirmed, Unclear and Missing analysis.
4. Generated project brief.
5. Deliverables checklist.
6. Clarification questions.

**Live Demo:** https://brife-ready.vercel.app/

**GitHub Repository:** https://github.com/RahulSharma-07/BrifeReady

---

## 16. Testing and Validation

Testing is important to ensure that the application processes different kinds of client requests correctly.

The following scenarios are recommended for manual validation:

| Test Scenario | Expected Behaviour |
|---|---|
| Empty input | The request should be rejected. |
| Very short input | Input validation should prevent processing. |
| Vague client request | Ambiguous requirements should be identified. |
| Missing project details | Missing information should be highlighted. |
| Detailed client request | Explicit requirements should be identified. |
| Contradictory instructions | Conflicting information should be flagged where supported. |
| Groq usage limit reached | The configured OpenAI alternative should be used. |
| Project creation | Project data should be saved successfully. |
| Project retrieval | The corresponding project data should be returned. |
| Project update and deletion | The requested project operation should be processed. |

The repository provides an ESLint command through `npm run lint`. A dedicated automated test script is not currently listed in `package.json`.

Manual testing results should be recorded as the team verifies each scenario.

---

## 17. Deployment

The repository includes Vercel deployment configuration and a `DEPLOY.md` file.

The general deployment process is:

1. Import the GitHub repository into Vercel.
2. Configure the required environment variables in the Vercel project settings.
3. Connect the required Supabase project.
4. Deploy the application.
5. Test the deployed application and its backend API operations.

The production URL should be tested after deployment to ensure that the frontend, AI provider integration and database operations work as expected.

---

## 18. Security and Privacy

BriefReady uses environment variables to manage API credentials and external service configuration.

Security practices include:

- Keeping AI provider keys outside frontend code.
- Excluding local environment files from the public repository.
- Using server-side API routes for AI operations.
- Using Supabase for database services.
- Defining Row Level Security policies in the database schema.

Client messages may be sent to third-party AI providers for processing. Users should avoid submitting confidential information that they are not authorised to share.

Security configurations, database access policies and deployed permissions should be tested before production use.

---

## 19. Limitations

The current project has the following limitations:

- AI-generated results may contain incorrect interpretations and require human review.
- Results depend on external AI provider availability and usage limits.
- Clarification questions must be shared with clients manually.
- Advanced features such as scope checking and evidence traceability require further development.
- The project does not currently provide automatic client communication through email or WhatsApp.
- Automated testing coverage requires further development.

---

## 20. Future Scope

Potential future enhancements include:

- Evidence Traceability for extracted requirements.
- Smart Clarification Prioritisation.
- Scope Boundary Checker.
- Comparison and clarity ranking of multiple client requests.
- Multiple project templates.
- Client approval and feedback workflows.
- Freelancer profiles and work portfolios.
- Freelancer discovery and leaderboard functionality.
- Collaboration between freelancers and clients.
- Integration with communication platforms.
- Expanded export formats and multi-language support.

These are future development possibilities and should not be interpreted as currently available functionality.

---

## 21. Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Run linting and build checks.
5. Test the affected functionality.
6. Submit a pull request describing your changes.

Example:

```bash
git checkout -b feature/your-feature
npm run lint
npm run build
```

---

## 22. License

No license file is currently provided in the repository. Please contact the repository owner for permission before reusing or distributing the project.

---

## 23. Acknowledgements and Team

BriefReady was developed as a collaborative hackathon project.

**Repository Owner:** [Rahul Sharma](https://github.com/RahulSharma-07)

**GitHub Repository:** https://github.com/RahulSharma-07/BrifeReady

We would like to acknowledge the organisers, mentors and everyone who contributed feedback and support during the development process.

---

**BriefReady — Stop Guessing. Start Building with Clarity.**
