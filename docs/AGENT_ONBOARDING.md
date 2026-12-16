# Incorporación de Agentes Remotos — Campo Colonia Padrón 4752

## 1. Clonado y entorno
```bash
git clone https://github.com/Lucho-design1/campo-colonia-4752.git
cd campo-colonia-4752
```
Entorno: Sin dependencias de runtime; validación estática de archivos y enlaces.

## 2. Reglas de trabajo
1. Lee `AGENTS.md`, `docs/CURRENT_STATE.md` y `docs/ROADMAP.md`.
2. Crea una rama nueva por tarea: `git checkout -b agent/<tu-agente>/<tarea-yyyymmdd>`.
3. Nunca edites ni empujes directamente a `main`/`master`; nunca hagas force-push ni merge automático.
4. Verifica tus cambios localmente con los tres comandos de `README.md` o en el workflow `verify-site.yml` del pull request.
5. Confirma que no haya secretos, `.env` reales, volcados `.db`/`.dump` ni PII/PHI antes de hacer push.
6. Empuja tu rama y abre un Pull Request describiendo archivos tocados, pruebas ejecutadas y riesgos residuales.
