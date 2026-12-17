# Security Policy / 安全策略

## Local-First Security Architecture

Meta-Agent is engineered to keep your code, credentials, and execution state strictly on your own Windows machine:

- **Loopback-Only Binding**: The local workbench server binds exclusively to `127.0.0.1` (never exposed to LAN unless you explicitly enable the opt-in QR/PIN Remote Control bridge).
- **4-Tier Permission Model**: Every new task defaults to **Read-Only** (`Read-Only → Execute → Auto-Review → Full Access`) and never carries over elevated permissions from prior tasks.
- **Incremental Backups & Isolated Module Sandboxes**: Write tasks take incremental pre-run backups with one-click revert; module development edits only an isolated sandbox copy and verifies per-file SHA-256 hashes before merging.
- **Redline Guardrails**: Paid APIs, external publishing, credential/secret edits, destructive Git operations (`reset --hard`, `push --force`), global installs, and system configuration changes are strictly intercepted for explicit user confirmation.
- **Private Feedback Isolation**: The optional Feedback module enforces server-side PBKDF2-SHA256 password hashing, HS256 JWT verification, and per-user row-level isolation so no user can ever read or reply to another user's private feedback.

## Verifying Official Binaries

Every official Windows release (`Setup.exe` and `MetaAgent.exe`) published on [GitHub Releases](https://github.com/jiangtaolee/metaagent/releases) includes SHA-256 checksums in its release notes. Always verify checksums before running downloaded binaries.

## Reporting a Vulnerability

If you discover a security vulnerability, please **do not** open a public issue. Report it privately by emailing:

- **Email**: [MetaAgent@163.com](mailto:MetaAgent@163.com)

Please include steps to reproduce, affected version (e.g., `v0.7.4`), and any relevant logs. We aim to acknowledge reports promptly.
