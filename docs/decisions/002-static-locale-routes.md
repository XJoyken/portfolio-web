# ADR 002 · Static locale routes

Status: accepted and implemented. The owner subsequently confirmed the EN/RU/KK content and name spellings; see `docs/OWNER_CONFIRMATIONS.md`.

Use English at the root and explicit RU and KK prefixes. Keep slugs consistent and generate matching HTML from the typed content and route descriptor. Give each page real language links to its equivalent route and localize metadata during the build.

Runtime-only locale switching would avoid generating extra pages, but would depend on client code, complicate sharing and lose language context on a direct request. Static locales yield linkable content with usable metadata and content before script execution. Each locale adds output files and requires parity checks. Homepage fragment retention can be enhanced after load while the locale links always target valid pages.
