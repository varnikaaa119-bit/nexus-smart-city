# Architecture status

## Source evidence
- Next.js App Router frontend using React, TypeScript, and Tailwind CSS.
- Express 5 API using Helmet, CORS, dotenv, and a 1 MB JSON body limit.
- FastAPI service with root and health endpoints.
- npm workspaces for web, API, and shared TypeScript contracts.
- Shared contracts classify data as OBSERVED, SIMULATED, or PREDICTED.

## Current boundaries
- The AI health endpoint explicitly reports `model_status: NOT_TRAINED`.
- Sample dashboard values are labelled as simulated in the supplied frontend.
- No persistent database, authentication/authorization implementation, live data-provider adapter, model training pipeline, or automated tests were included in the supplied source notes.
- The screenshots show map, traffic, environment, prediction, and assistant screens; their full implementation source was not present in the supplied notes.

## Required follow-up
1. Compare this repository snapshot with the full local project directory.
2. Add dependency lockfiles and pin Python dependencies.
3. Add automated API and AI-service tests.
4. Implement and validate real provider integrations and model workflows.
5. Review production CORS, authentication, secrets, observability, and deployment configuration.
