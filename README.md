# AS-Sentry

AI-native clinical trial screening system for Angelman Syndrome.

AS-Sentry takes a patient's unstructured medical records, reasons through them against real clinical trial eligibility criteria from [ClinicalTrials.gov](https://clinicaltrials.gov), and produces a step-by-step analysis — replacing a process that today is entirely manual and error-prone.

## Why This Exists

Clinical trial patient screening is one of the most time-consuming bottlenecks in drug development. A single coordinator manually reviews each patient's medical records against complex eligibility criteria. For rare diseases like Angelman Syndrome, where the patient pool is tiny and every match matters, human error in this process has real consequences for families.

AS-Sentry rebuilds this workflow from scratch as an AI-native system.

## What It Does

- **Real-time trial data** — Pulls active clinical trials from ClinicalTrials.gov
- **AI-powered screening** — Reads unstructured medical notes and cross-references them against trial-specific inclusion/exclusion criteria
- **Reasoning trace** — Every screening decision comes with a step-by-step explanation of the AI's logic
- **Safety guardrails** — Hard rules (age range, genotype) that override the AI if it makes a safety-critical error
- **Per-trial analysis** — The same patient can be screened across multiple trials independently
- **Batch analysis** — Screen an entire patient roster with one click
- **Human-in-the-loop** — The AI screens, but only a human coordinator can approve a patient for physician review

## Architecture

### Frontend (`/client`)
- React + Vite
- Ant Design component library
- TanStack React Query for data fetching
- SCSS with design tokens

### Backend (`/platform`)
- Laravel 12
- PostgreSQL
- Google Vertex AI (Gemini) for clinical reasoning
- ClinicalTrials.gov API integration

### Infrastructure
- Laradock (Docker) for local development
- Nginx, PHP-FPM, PostgreSQL containers

## Getting Started

### Prerequisites
- Docker & Docker Compose
- Node.js 18+
- npm or yarn

### Backend Setup

```bash
cd platform/laradock
cp .env.example .env
# Configure your Vertex AI credentials and database settings
docker-compose up -d nginx postgres
docker-compose exec workspace composer install
docker-compose exec workspace php artisan migrate
docker-compose exec workspace php artisan db:seed
```

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

The frontend dev server runs on port 3000 and proxies API requests to the Laravel backend.

## Key Design Decisions

### Where AI Stops
The critical decision that must remain human is **approving a patient for trial enrollment**. A wrong enrollment could expose a vulnerable patient to an unsafe drug, cause devastating emotional harm to families, and jeopardize an entire clinical trial. The AI screens and explains — the human decides.

### Guardrails
Hard safety rules independently verify critical criteria (age range, genotype) and override the AI's determination if they conflict. These are not suggestions — they are enforced constraints.

### Transparency
Every AI decision includes a full reasoning trace so the coordinator can verify the logic before acting. No black-box recommendations.

## License

Proprietary. All rights reserved.
