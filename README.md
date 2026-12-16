# Campo Colonia — Padrón 4752

Sitio estático y dossier técnico-comercial para un predio rural de 115 ha en el departamento de Colonia, Uruguay. El proyecto no requiere backend ni servicios propios para mostrar el contenido.

## Para visitantes

El sitio publicado está en [GitHub Pages](https://lucho-design1.github.io/campo-colonia-4752/). Se puede abrir localmente sin instalar dependencias de la aplicación:

```bash
python3 -m http.server 8088 --bind 127.0.0.1 --directory web
```

Visita `http://127.0.0.1:8088`. El servidor sólo sirve los archivos estáticos de `web/`; no expone CRM ni otros materiales del repositorio.

## Contenido y estructura

- `web/`: sitio multipágina HTML/CSS/JavaScript, idiomas ES/EN/PT/ZH/JA/KO, comparativa internacional, calculadora y asistente.
- `web/img/`, `assets/` y `videos/`: recursos visuales y audiovisuales.
- `FICHA_TECNICA_CAMPO_COLONIA_115HA.pdf` y `FICHA_VERIFICADA.md`: documentación técnica y catastral.
- `promocion/` y `crm/`: materiales internos de difusión y plantillas de seguimiento; no se publican desde Pages.
- `scripts/verification/`: verificadores locales y fixtures de regresión.
- `docs/`: arquitectura, estado, hoja de ruta e incorporación de agentes.

El despliegue de Pages sirve `web/` mediante `.github/workflows/pages.yml`. La verificación de pull requests usa `.github/workflows/verify-site.yml`, tiene permiso `contents: read` y no publica ni despliega el sitio. Las instrucciones para agentes están centralizadas en `AGENTS.md`, con adaptadores para las herramientas compatibles.

## Verificación local

Requisitos: Python 3, Node.js y Beautiful Soup 4 para el verificador HTML. Instala la dependencia de Python si hace falta:

```bash
python3 -m pip install beautifulsoup4==4.13.4
```

Ejecuta desde la raíz del repositorio:

```bash
python3 scripts/verification/colonia_structure.py
node scripts/verification/colonia_languages.cjs
node scripts/verification/colonia_assistant_regression.cjs
```

Los verificadores son locales y deterministas; escriben sus archivos de evidencia en el directorio temporal del sistema operativo o en el directorio indicado por `COLONIA_VERIFICATION_DIR`. No requieren acceso a la red. El primer verificador valida estructura HTML, rutas de recursos y traducciones; los otros dos revisan catálogos, cálculos, intenciones y regresiones del asistente.

## Límites y operación

- Es un sitio estático: no ofrece autenticación, almacenamiento, procesamiento de formularios ni actualización automática de datos.
- Las comprobaciones locales cubren el contenido y casos incluidos en los verificadores; no sustituyen pruebas manuales en navegadores, lectores de pantalla o dispositivos reales, ni confirman disponibilidad de enlaces externos o del servicio de Pages.
- `verify-site.yml` se ejecuta en `pull_request`; no reemplaza ni modifica el workflow de despliegue de Pages.
- Cambia `web/` para el contenido publicado. Los directorios `crm/` y `promocion/` no forman parte del artefacto desplegado.

## Reversión

Para deshacer un cambio integrado, crea una reversión revisable con `git revert <sha-del-commit>` y abre un pull request; no uses reset ni force-push sobre ramas compartidas. Pages se actualiza al integrar la reversión en `main`. Si un despliegue falla, consulta el resultado del workflow de Pages y corrige o revierte el cambio de contenido; ejecutar `verify-site.yml` por sí solo no publica una versión.
