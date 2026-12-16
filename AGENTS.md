# AGENTS.md — Campo Colonia Padrón 4752

Sitio estático y dossier técnico-comercial independiente desacoplado de Sovereign Swarm.

<!-- CLOUD-FIRST-STANDARD-V1 -->
## Estándar Multiagente Cloud-First (`campo-colonia-4752`)

- **Repositorio canónico:** `https://github.com/Lucho-design1/campo-colonia-4752` (la fuente de verdad es GitHub, no copias locales en la Mac).
- **Ramas por agente y tarea:** trabajar siempre en una rama nueva `agent/<agente>/<tarea-yyyymmdd>` (ej. `agent/codex/fix-auth-20261205`). Nunca editar ni hacer push directo sobre `main`/`master`.
- **Cero merges automáticos y cero force-push:** toda integración pasa por Pull Request con CI en verde y revisión humana o de otro agente.
- **Dependencias reproducibles:** respetar archivos lock/requirements (`requirements*.txt`, `uv.lock`, `package-lock.json`).
- **Seguridad fail-closed:** prohibido commitear `.env*` reales, llaves privadas, tokens, volcados `.db`/`.dump`, datos de pacientes (PHI) o contactos personales.
- **Fin de sesión obligatorio:** ejecutar pruebas relevantes, verificar `git status` y `git diff`, empujar la rama a `origin` y dejar resumen de commits, pruebas y riesgos pendientes.
- **Adaptadores de instrucciones:** `AGENTS.md` es la fuente única; `CLAUDE.md`, `GEMINI.md`, `.qoder/rules/project-standard.md` y `.github/copilot-instructions.md` remiten aquí.
- **Incorporación remota:** ver `docs/AGENT_ONBOARDING.md`, `docs/ARCHITECTURE.md`, `docs/CURRENT_STATE.md` y `docs/ROADMAP.md`.
