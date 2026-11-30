# Campo Colonia — Padrón 4752 (115 ha, Departamento de Colonia, Uruguay)

Proyecto web estático y dossier comercial/técnico independiente, extraído y desacoplado completamente de *Sovereign Swarm* (sin dependencias de backend Python, ni referencias a tokens `$SOV` / `pump.fun` ni secretos).

## Estructura

- `web/` — Sitio multipágina estático (HTML/CSS/JS, soporte multi-idioma, comparativa internacional y asistente interactivo).
- `FICHA_TECNICA_CAMPO_COLONIA_115HA.pdf` y `FICHA_VERIFICADA.md` — Ficha técnica y catastral verificada.
- `assets/`, `videos/` — Material visual y audiovisual del predio.
- `promocion/`, `crm/` — Material de difusión y plantillas de seguimiento comercial.
- `scripts/verification/` — Pruebas automatizadas de estructura, idiomas, subdivisión y regresión del asistente.

## Sitio publicado

https://lucho-design1.github.io/campo-colonia-4752/ (GitHub Pages, se despliega desde `web/` con `.github/workflows/pages.yml`).

## Previsualización local

```bash
python3 -m http.server 8088 --bind 127.0.0.1 --directory web
```

Luego abrir `http://127.0.0.1:8088`.

## Verificación

```bash
python3 scripts/verification/colonia_structure.py
node scripts/verification/colonia_languages.cjs
node scripts/verification/colonia_assistant_regression.cjs
```
