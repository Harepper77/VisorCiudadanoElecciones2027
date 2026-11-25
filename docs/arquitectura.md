# Arquitectura propuesta del visor electoral

Esta demostración usa personajes literarios y no contiene candidaturas reales ni evaluaciones.

## Evolución prevista

1. Catálogo de procesos, cargos, distritos, municipios y contiendas versionados con fuentes del INE y organismos locales.
2. Personas, postulaciones y trayectoria como entidades separadas. Cada afirmación tendrá enlace, fecha, estado de revisión y responsable editorial.
3. Ingesta de fuentes públicas con validación, detección de homónimos y revisión humana antes de publicar.
4. Dashboard con filtros por cargo, entidad, distrito y etapa, mostrando cobertura y fecha de corte.
5. Evaluación de desempeño por cargo y periodo: indicadores desagregados, competencias, contexto, fórmula, fuente y límites. Sin calificación global automática; evidencia insuficiente se identifica explícitamente.
6. Seguridad: control de acceso editorial, MFA, revisión de dos personas para afirmaciones sensibles, protección contra XSS y SSRF, auditoría y respaldos. Privacidad: minimización, exclusión de datos sensibles y procesos de corrección.

La publicación de perfiles reales requiere una política editorial, revisión de protección de datos y fuentes individuales verificadas.
