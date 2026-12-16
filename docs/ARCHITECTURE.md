# Arquitectura — Campo Colonia Padrón 4752

## Resumen
Sitio estático y dossier técnico-comercial independiente desacoplado de Sovereign Swarm.

## Estructura y referencias
Sitio multipágina estático HTML/CSS/JavaScript en `web/`, publicado vía `.github/workflows/pages.yml`. El workflow `verify-site.yml` valida pull requests con permiso `contents: read`; no despliega a Pages.

## Estándar Cloud-First
- Fuente única de verdad en GitHub (`https://github.com/Lucho-design1/campo-colonia-4752`).
- La aplicación no requiere backend ni dependencias de runtime. La verificación estructural requiere Python y Beautiful Soup; los otros verificadores usan Node.js.
