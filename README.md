# NEXUS Smart City — Urban Intelligence Platform

<p align="center">
  <strong>AI-powered urban intelligence and Smart City Digital Twin for Varanasi, India</strong><br/>
  Explore city locations, inspect traffic and environmental indicators, and investigate urban trends through a unified dashboard.
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-black?logo=next.js"/>
  <img alt="React" src="https://img.shields.io/badge/React-19-149eca?logo=react"/>
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript"/>
  <img alt="FastAPI" src="https://img.shields.io/badge/FastAPI-Python-009688?logo=fastapi"/>
  <img alt="Status" src="https://img.shields.io/badge/status-development-orange"/>
</p>

> **Important:** This repository is a development snapshot based on the source notes and screenshots supplied for the project. Several dashboard values are explicitly simulated. The AI service currently reports `model_status: NOT_TRAINED`; do not interpret the displayed forecasts as validated ML predictions or live city telemetry.

## Overview

NEXUS is a smart-city dashboard concept focused on Varanasi. It brings together map-based place exploration, traffic indicators, environmental summaries, traffic forecast visualizations, and an AI-assistant interface in a single urban-intelligence workspace.

The project is intended to grow into a modular platform with a web application, an API service, shared TypeScript contracts, and a Python AI service.

## Product vision

- Make urban information easier to explore and understand.
- Present traffic and environmental context alongside geographic locations.
- Clearly distinguish observed, simulated, and predicted information.
- Provide a foundation for forecasting, alerts, and AI-assisted city queries.
- Evolve toward a secure, accessible, maintainable, and deployable digital-twin platform.

## Screenshots

The screenshots below were supplied with the project. They are intended to document the UI design and visible workflows. **Image files still need to be added to `docs/screenshots/`** before the Markdown image embeds can render in this repository.

| Overview and place search | Selected place map |
|---|---|
| `docs/screenshots/01-overview-godowlia-map.webp` | `docs/screenshots/02-assi-ghat-map.webp` |

| Traffic dashboard | Environment dashboard |
|---|---|
| `docs/screenshots/03-traffic-overview-dashboard.webp` | `docs/screenshots/04-environment-dashboard.webp` |

| Traffic predictions | NEXUS AI assistant |
|---|---|
| `docs/screenshots/05-traffic-predictions.webp` | `docs/screenshots/06-nexus-ai-assistant.webp` |

## Features represented in the project

- **City overview:** dashboard cards and district-level illustrative indicators.
- **Place exploration:** location search and map-oriented exploration shown in the supplied UI screenshots.
- **Traffic intelligence:** congestion comparisons and hourly pattern visualizations.
- **Environment:** AQI, temperature, humidity, wind, and pollutant summary UI.
- **Traffic forecast UI:** near-term forecast cards and chart presentation.
- **AI assistant UI:** chat-style interface for questions about traffic, environment, predictions, and places.
- **Service health endpoints:** Express API and FastAPI AI-engine health routes.
- **Shared contracts:** TypeScript types for data source classification, roles, alerts, traffic, weather, and API responses.

These are feature surfaces visible in the supplied code and screenshots. They do not imply that live provider integrations, authentication, a trained model, or production data pipelines are already implemented.

## Architecture

The supplied source notes describe this monorepo layout:

```text
nexus-smart-city/
├── apps/
│   ├── web/                 # Next.js + React + TypeScript frontend
│   │   └── src/app/         # App Router layout, page, global styles
│   └── api/                 # Express + TypeScript API
│       └── src/             # API app and server bootstrap
├── packages/
│   └── shared-types/        # Shared TypeScript contracts
├── services/
│   └── ai-engine/           # FastAPI Python service
│       └── app/
├── docs/
│   ├── architecture/
│   └── screenshots/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

### Service responsibilities

| Component | Technology | Current responsibility |
|---|---|---|
| Web | Next.js, React, TypeScript, Tailwind CSS 4 | Dashboard shell and UI |
| API | Node.js, Express 5, TypeScript, Helmet, CORS | Versioned API and health endpoint |
| AI engine | Python, FastAPI | Service health endpoint; model not trained |
| Shared types | TypeScript | Shared data contracts |
| Workspace tooling | npm workspaces, concurrently | Local multi-service development |

### High-level request flow

```mermaid
flowchart LR
  User[User] --> Web[Next.js Web App]
  Web --> API[Express API]
  Web -. planned integration .-> AI[FastAPI AI Engine]
  API --> Types[Shared TypeScript Contracts]
  AI --> Model[Future validated model]
```

This diagram describes the intended service boundaries. The current source snapshot does not show a complete data-provider pipeline, persistent database, authentication system, or trained forecasting model.

## Technology stack

- **Frontend:** Next.js 16, React 19, TypeScript 5.9, Tailwind CSS 4.
- **Backend API:** Node.js 22+, Express 5, TypeScript, Helmet, CORS, dotenv, Zod dependency.
- **AI service:** Python, FastAPI, Uvicorn.
- **Monorepo:** npm workspaces and concurrently.
- **Mapping and visualization:** map-based UI is visible in screenshots; exact map provider and integration source were not included in the supplied source notes.

## Prerequisites

- Node.js 22 or later.
- npm 10 or later.
- Python 3.10+ (Python 3.11 is a sensible service environment).
- Git.

## Local setup

Clone the repository:

```bash
git clone https://github.com/varnikaaa119-bit/nexus-smart-city.git
cd nexus-smart-city
```

Install JavaScript workspace dependencies:

```bash
npm install
```

Create and activate a Python virtual environment for the AI service:

**Windows PowerShell**
```powershell
py -3.11 -m venv services/ai-engine/.venv
services/ai-engine/.venv/Scripts/Activate.ps1
python -m pip install --upgrade pip
pip install fastapi "uvicorn[standard]"
```

**macOS / Linux**
```bash
python3.11 -m venv services/ai-engine/.venv
source services/ai-engine/.venv/bin/activate
python -m pip install --upgrade pip
pip install fastapi "uvicorn[standard]"
```

> The supplied project notes did not include a Python dependency lockfile or complete Python requirements file. The commands above install the imports visible in the supplied AI service file; add a pinned `requirements.txt` when the Python service dependencies are finalized.

## Run locally

From the repository root, start all three services:

```bash
npm run dev
```

Or run services separately in three terminals:

```bash
npm run dev:web
npm run dev:api
npm run dev:ai
```

Default local endpoints from the supplied configuration:

| Service | URL |
|---|---|
| Web app | http://127.0.0.1:3000 |
| Express API | http://127.0.0.1:4000 |
| Express health | http://127.0.0.1:4000/api/v1/health |
| FastAPI AI engine | http://127.0.0.1:8000 |
| AI health | http://127.0.0.1:8000/health |
| FastAPI docs | http://127.0.0.1:8000/docs |

Build and type-check the JavaScript workspaces:

```bash
npm run typecheck
npm run build
```

These commands are documented from the scripts in the supplied root package manifest; they have not been executed as part of this repository upload.

## Environment configuration

The Express API reads:

| Variable | Default | Purpose |
|---|---|---|
| `API_PORT` | `4000` | API listening port |
| `API_HOST` | `127.0.0.1` | API bind host |
| `NODE_ENV` | `development` | Runtime environment |
| `WEB_ORIGIN` | `http://localhost:3000` | Allowed browser origin |

The current FastAPI CORS configuration allows the two local frontend origins in code. Production deployments should replace development origins with explicit trusted origins from environment configuration.

Never commit `.env` files, API keys, passwords, tokens, database credentials, or private keys. Use deployment-platform secret management for production secrets.

## API reference

### Express API

- `GET /api/v1` — API welcome and version information.
- `GET /api/v1/health` — API health response with service status, environment, and timestamp.

### FastAPI AI engine

- `GET /` — AI service welcome response.
- `GET /health` — AI service status and model status.

The AI health endpoint currently returns `model_status: NOT_TRAINED`. No model inference endpoint, training pipeline, dataset, or evaluation report was present in the supplied source notes.

## Data integrity and AI/ML status

The shared contract defines three source classes:

- `OBSERVED`: measured or retrieved from a named source.
- `SIMULATED`: demo or synthetic values.
- `PREDICTED`: model-generated estimates.

Keep the source type, provider, and timestamp attached to observations. Do not label simulated values as real-time measurements. Before publishing model-performance claims, add a documented dataset, preprocessing pipeline, time-aware or otherwise appropriate train/validation/test split, baseline, metrics, leakage checks, and reproducible evaluation.

## Security notes

- The API uses Helmet and disables Express's `X-Powered-By` header.
- The API limits JSON request bodies to 1 MB and configures a specific CORS origin.
- The AI service currently has development-only CORS origins hard-coded.
- No authentication or authorization implementation was present in the supplied source notes.
- No dependency vulnerability scan or secret scan has been run for this upload.
- Do not expose internal stack traces or provider credentials in client responses.
- Validate all external and user-supplied data at service boundaries.
- Restrict production CORS origins and bind public services intentionally.

See [SECURITY.md](SECURITY.md) for reporting and status notes.

## Testing and validation

No test files or test scripts were included in the supplied project notes. No automated tests, build, type-check, integration checks, or dependency audit are claimed as passing in this repository snapshot.

Recommended next checks:

1. Install dependencies from committed lockfiles.
2. Run `npm run typecheck` and `npm run build`.
3. Add API tests for health, validation, error handling, and CORS.
4. Add AI service tests and model evaluation tests once inference exists.
5. Add browser-level tests for key dashboard journeys.
6. Add CI for tests, type checks, dependency scanning, and secret scanning.

## Roadmap

- [ ] Add the complete original source and verify all files against the working local project.
- [ ] Add the six supplied screenshots under `docs/screenshots/`.
- [ ] Add lockfiles and a pinned Python requirements file.
- [ ] Add API schemas, validation, tests, and complete endpoint documentation.
- [ ] Implement secure authentication and role-based authorization if required.
- [ ] Integrate documented traffic and environmental data providers.
- [ ] Build and evaluate a reproducible traffic forecasting model.
- [ ] Add a real interactive 3D city model and map provider attribution.
- [ ] Add monitoring, structured logging, CI, and deployment manifests.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Keep pull requests focused, include test evidence, and update documentation when behavior or configuration changes.

## License

Distributed under the MIT License. See [LICENSE](LICENSE). Confirm that all third-party assets and future source contributions are compatible before redistribution.
