<!-- CLOUD-FIRST-STANDARD-V1 -->
# Instrucciones para Gemini / Antigravity — Campo Colonia Padrón 4752

Lee y cumple obligatoriamente [`AGENTS.md`](AGENTS.md) antes de editar archivos o ejecutar comandos.

- **Repositorio canónico:** `https://github.com/Lucho-design1/campo-colonia-4752`
- **Rama de trabajo obligatoria:** crea `agent/<agente>/<tarea-yyyymmdd>` desde la rama principal actualizada; nunca hagas merge automático ni force push.
- **Documentación clave:** `docs/ARCHITECTURE.md`, `docs/CURRENT_STATE.md`, `docs/ROADMAP.md` y `docs/AGENT_ONBOARDING.md`.
- **Cierre de sesión:** ejecuta `python3 scripts/verification/colonia_structure.py`, `node scripts/verification/colonia_languages.cjs` y `node scripts/verification/colonia_assistant_regression.cjs`; revisa secretos/PII y el estado de Git.
