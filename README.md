# TV Root Inspector (TizenBrew)

A read-only TizenBrew application module for collecting basic browser/Tizen API information and logging the Node service process UID/GID.

## Module layout

- `package.json` — TizenBrew application module manifest.
- `service.js` — Node.js service identity report (UID/GID, runtime, architecture).
- `app/` — local web UI and read-only Tizen systeminfo queries.

## Install

Add this public GitHub repository in TizenBrew using `Tamerlan459/TV-Root-Inspector`.

## Important limitations

- This is a diagnostic module, not a root exploit.
- Browser JavaScript runs in a web sandbox and cannot grant itself root.
- The Node service UID is reported in the TizenBrew service log. UID 0 would confirm root only for that service process.
- The module does not execute shell commands, alter settings, write system files, or attempt privilege escalation.
- Tizen 5.0 API availability and the exact TizenBrew service lifecycle must be tested on the target TV.
