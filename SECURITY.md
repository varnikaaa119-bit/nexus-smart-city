# Security Policy

## Reporting
Please do not disclose exploitable vulnerabilities in public issues. Contact the repository maintainer privately through the security contact configured on the GitHub repository.

## Current security status
This repository is an early development snapshot. The supplied source notes show Helmet and CORS configuration in the Express API, a JSON body-size limit, and development CORS settings in the FastAPI service.

Authentication, authorization, production secret handling, complete input validation, dependency scanning, and deployment hardening were not evidenced in the supplied source notes. No comprehensive security audit is claimed.

## Safe handling
- Never commit credentials or production environment files.
- Rotate any credential accidentally exposed in Git history.
- Validate and constrain all external and user input.
- Restrict CORS to trusted production origins.
- Keep dependencies patched and scan them regularly.
