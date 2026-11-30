# Datos del dashboard "Necesidades y presupuesto"

Estos scripts generan `data/presupuesto-2025.js` a partir de datos abiertos oficiales. Los archivos descargados no se versionan.

## Fuentes (descargar en una carpeta `raw/`)
| Archivo | Origen |
|---|---|
| `raw/ejercicio/` (zip `ejercicio_del_gasto_2025.zip`) | SHCP · Transparencia Presupuestaria → Datos Abiertos → Gasto Federalizado 2025, informe definitivo |
| `raw/destino/` (zip `ef2025.zip`) | SHCP · Gasto Federalizado (Destino del Gasto) 2025, informe definitivo |
| `raw/infog/01.pdf` … `32.pdf` | INEGI · `pm_infog_XX_2024.pdf`, infografías estatales de pobreza multidimensional 2024 |
| `raw/envipe_rr.pdf` | INEGI · `ENVIPE2026_RR.pdf`, reporte de resultados (cuadro 2) |

## Orden
```
uv run --with pymupdf python -I 1_pobreza_inegi.py <ruta>/raw
uv run --with pymupdf python -I 2_carencias_inegi.py <ruta>/raw
uv run --with pymupdf python -I 3_victimas_envipe.py <ruta>/raw
uv run --with pandas  python -I 4_construir_presupuesto.py <ruta>/raw ../../data/presupuesto-2025.js
```
El paso 2 no logra leer el bloque de series de Michoacán (16) y Veracruz (30). Esos valores se completaron a mano con el texto de sus infografías: Michoacán salud 46.1, seguridad social 61.2, servicios básicos 16.1, alimentación 20.4; Veracruz alimentación 14.2.

## Comprobaciones
- Total transferido 2025: 1,240,273 mdp, de los cuales 222,890 son para municipios (FAIS municipal y FORTAMUN).
- Obras sin contar las canceladas: 90,508, con 160,604 mdp pagados.
- Las carencias leídas de las gráficas coinciden con las cifras que da el texto de cada infografía.
- Víctimas 2025: coinciden con el texto del INEGI (CDMX 34,930; Chiapas 13,462).
