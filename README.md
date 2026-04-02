# InformalidadAI

**La IA generativa viene por tu trabajo? Depende de donde vives, que haces y si tienes internet.**

Una pagina interactiva que explora como la inteligencia artificial generativa impacta al mercado laboral mexicano, donde 6 de cada 10 trabajadores son informales y la brecha digital modula quien esta realmente expuesto.

---

## Que es esto

Los indices internacionales de exposicion a IA (Stanford, OCDE, FMI) asumen que todos los trabajadores estan conectados, formalizados y operan bajo las mismas condiciones. En Mexico, eso no es cierto:

- **58% de los trabajadores son informales** — sin contrato, sin seguro social, sin prestaciones
- **La brecha digital es enorme** — 69% de acceso en zonas urbanas vs 29% en rurales
- **La IA generativa no afecta por igual** — un contador en CDMX tiene 2.5x mas exposicion que un vendedor ambulante en Oaxaca

Este proyecto cruza tres fuentes de datos oficiales para construir un indice de **exposicion efectiva** que incorpora estos factores:

```
exposicion_efectiva = AIOE x acceso_digital x (1 - 0.5 x informal)
```

Donde:
- **AIOE** (AI Occupational Exposure): indice de Felten, Raj y Seamans (NYU) que mide que tan expuesta esta cada ocupacion a las capacidades cognitivas de la IA generativa — procesamiento de lenguaje, reconocimiento de patrones, toma de decisiones, generacion de contenido. No mide automatizacion robotica ni IA con percepcion espacial.
- **Acceso digital**: indice compuesto (internet, tipo de conexion, computadora, smartphone) calculado por estado y zona urbana/rural (64 estratos)
- **Formalidad**: trabajadores con seguridad social reciben el score completo; informales reciben un descuento del 50%, reflejando la menor probabilidad de adopcion tecnologica en ausencia de incentivos empresariales

---

## Hallazgos principales

| Metrica | Valor |
|---------|-------|
| Poblacion analizada | 63.3 millones de trabajadores ocupados |
| Tasa de informalidad | 58.4% |
| Exposicion media (formales) | 39.4% |
| Exposicion media (informales) | 15.7% |
| Ratio formal/informal | 2.5x |
| Estado mas expuesto | Ciudad de Mexico (48.4%) |
| Estado menos expuesto | Chiapas (10.9%) |

**La paradoja central**: la informalidad y la desconexion digital "protegen" a millones de trabajadores de la disrupcion por IA generativa — pero esa proteccion no es virtud, es exclusion economica. Un escudo que tambien es una trampa.

La IA puede escribir un contrato legal en 30 segundos, pero no puede doblar una tortilla.

---

## Fuentes de datos

| Fuente | Descripcion | Periodo |
|--------|-------------|---------|
| **ENOE** (INEGI) | Encuesta Nacional de Ocupacion y Empleo — 203,688 registros individuales con factor de expansion trimestral | 2025-T4 |
| **ENDUTIH** (INEGI) | Encuesta Nacional sobre Disponibilidad y Uso de TIC en Hogares — microdatos de hogares | 2024 |
| **SINCO 2019** (INEGI) | Sistema Nacional de Clasificacion de Ocupaciones — 492 grupos unitarios | 2019 |
| **AIOE** (Felten et al.) | AI Occupational Exposure index — 774 codigos SOC con scores 0-1 | 2021 |
| **Crosswalk SINCO-SOC** | Tablas comparativas del paquete `occupationcross` (R) | 2019 |

---

## Pipeline de datos

El proyecto tiene un pipeline de 7 scripts en Python que transforman los datos crudos de INEGI en el dataset maestro y el JSON que consume la pagina web:

```
01_download.py       → Descarga datos externos (AIOE, crosswalks BLS)
02_parse_sinco.py    → Parsea el catalogo SINCO 2019 (PDF → tabla, 492 grupos unitarios)
03_clean_enoe.py     → Limpia ENOE: filtros, cruces SDEMT x COE1T, variable de informalidad
04_clean_endutih.py  → Construye Indice de Acceso Digital (64 estratos: 32 estados x urbano/rural)
05_build_ai_index.py → Crosswalk SINCO → SOC → AIOE (494 codigos, 96.1% cobertura ponderada)
06_merge_master.py   → Cruce final: ENOE + SINCO + AIOE + ENDUTIH → dataset_maestro.parquet
07_visualize.py      → Graficas Plotly (6 HTML interactivos + 1 PNG)
```

### Crosswalk ocupacional

La cadena de traduccion SINCO → AIOE fue el desafio tecnico central. Se usaron tres estrategias:

1. **SINCO → SOC directo** via tablas comparativas del paquete `occupationcross` — matching a 5 digitos (SOC minor group). 387 codigos SINCO mapeados.
2. **SINCO → ISCO-08 → SOC** como complemento — 43 codigos adicionales.
3. **Imputacion** por grupo principal (2 digitos) o division (1 digito) para codigos sin match directo — 64 codigos.

Resultado: **494 codigos SINCO con score AIOE**, cubriendo el **96.1% de la poblacion ocupada ponderada**.

### Notas sobre los datos de ENOE 2025

La ENOE 2025-T4 tiene diferencias importantes respecto a ediciones anteriores:
- Nombres de columnas en minusculas (`cve_ent` en vez de `ENT`, `fac_tri` en vez de `FAC`)
- Variables como `INGOCUP`, `TUE1`, `SEG_SOC` se movieron de COE1T a SDEMT
- La variable `TIL` (informalidad laboral) no existe; se usa `SEG_SOC` (acceso a seguridad social) como proxy (~0.90 de correlacion)

---

## Stack tecnico

### Pagina web
- **Next.js 16** (App Router) — React server/client components
- **Tailwind CSS 4** — dark theme inspirado en apple.com
- **Framer Motion** — animaciones de scroll (fade-in, conteo animado, parallax)
- **D3.js** — mapa coropletico de Mexico (32 estados) y scatter plot interactivo
- **Vercel** — deploy y hosting

### Pipeline de datos
- **Python 3.9** con pandas, pyarrow, pdfplumber, openpyxl, xlrd
- **Parquet** para almacenamiento intermedio (compresion, tipos preservados)
- Datos pre-agregados en **JSON** (~76 KB) para consumo web — no se sube el parquet de 4 MB ni los datos crudos de INEGI

---

## Estructura del proyecto

```
web/
├── public/data/
│   ├── dashboard.json       # Datos agregados: nacional, 32 estados, quintiles, scatter (76 KB)
│   └── mexico-states.json   # GeoJSON simplificado de Mexico (185 KB)
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Layout raiz con metadata SEO en espanol
│   │   ├── page.tsx         # Entry point
│   │   └── globals.css      # Dark theme, scrollbar, tooltip styles
│   ├── components/
│   │   ├── Hero.tsx              # "La IA generativa viene por tu trabajo?"
│   │   ├── ContextSection.tsx    # IA generativa vs automatizacion robotica
│   │   ├── InformalitySection.tsx # 58% con bloques visuales animados
│   │   ├── DigitalGapSection.tsx  # Urbano 69% vs Rural 29%
│   │   ├── FormulaSection.tsx     # 3 circulos: ocupacion x digital x formalidad
│   │   ├── MapSection.tsx         # Mapa coropletico + selector + panel de estado
│   │   ├── ParadoxSection.tsx     # Scatter: informalidad vs exposicion (32 burbujas)
│   │   ├── FuturesSection.tsx     # Dos futuros posibles + camino viable
│   │   ├── Footer.tsx             # Creditos, CTAs, nota metodologica colapsable
│   │   ├── AnimatedNumber.tsx     # Conteo animado con ease-out cubic
│   │   ├── ClientPage.tsx         # Orquestador: carga JSON y renderiza secciones
│   │   └── Section.tsx            # Wrapper con scroll-triggered opacity
│   └── lib/
│       └── types.ts               # Interfaces TypeScript para el JSON
└── package.json
```

---

## Auditoria de datos

Antes de publicar se realizo una auditoria completa del dataset maestro:

- **Formula verificada al 100%** — desviacion maxima = 0 en 195,645 registros
- **Cobertura AIOE**: 96.1% (3.6% sin codigo SINCO recibe exposicion = 0)
- **Acceso digital**: 100% cobertura
- **Patrones geograficos coherentes**: CDMX top, Chiapas/Oaxaca/Guerrero al fondo
- **Informalidad por estado**: Oaxaca 81.8% (max), Coahuila 36.3% (min) — consistente con datos oficiales
- **Quintiles monotonos**: informalidad decrece consistentemente de Q1 (74.7%) a Q5 (46.0%)
- **Poblacion**: 63.3M, alineado con la cifra publicada por INEGI para 2025-T4

---

## Limitaciones

1. **Un solo trimestre** — Analisis transversal de 2025-T4, sin tendencia temporal. No podemos decir si la exposicion esta aumentando o disminuyendo.
2. **AIOE desarrollado para EE.UU.** — El indice fue calibrado con ocupaciones estadounidenses (SOC). La traduccion via crosswalk SINCO → SOC introduce ruido; no todas las ocupaciones mexicanas tienen equivalente directo.
3. **Informalidad por proxy** — Usamos acceso a seguridad social (SEG_SOC) en lugar de la variable TIL (informalidad laboral). La correlacion entre ambas es ~0.90 pero SEG_SOC sobreestima informalidad en ~2.4 puntos porcentuales.
4. **3.6% sin clasificar** — 8,043 registros de la ENOE (2.3M personas ponderadas) carecen de codigo SINCO y reciben exposicion = 0. Son trabajadores cuya ocupacion no fue codificada en el cuestionario.
5. **Descuento de informalidad (0.5) es una estimacion** — No hay evidencia empirica directa para Mexico del factor exacto. Es un parametro configurable en el pipeline.
6. **IA generativa, no automatizacion general** — Solo medimos exposicion a capacidades cognitivas de la IA (texto, datos, imagenes), no automatizacion robotica ni IA con percepcion espacial.

---

## Desarrollo local

```bash
git clone https://github.com/raulgabino/informalidad-ai.git
cd informalidad-ai
npm install
npm run dev        # http://localhost:3000
```

Para regenerar los datos desde cero se necesitan los scripts del pipeline (`src/01_download.py` a `src/07_visualize.py`) y los datos crudos de INEGI (~13 GB). Los scripts y datos procesados estan en el directorio padre del proyecto, no en este repositorio.

---

## Autor

**Raul Gabino Quilantan**
raulgabino@gmail.com

Desarrollo asistido por Claude (Anthropic).

---

## Licencia

MIT

---

## Referencias

- Felten, E., Raj, M., & Seamans, R. (2021). *Occupational, industry, and geographic exposure to artificial intelligence: A novel dataset and its potential uses*. Strategic Management Journal, 42(12), 2195-2217.
- INEGI. Encuesta Nacional de Ocupacion y Empleo (ENOE), 4to trimestre 2025.
- INEGI. Encuesta Nacional sobre Disponibilidad y Uso de Tecnologias de la Informacion en los Hogares (ENDUTIH), 2024.
- INEGI. Sistema Nacional de Clasificacion de Ocupaciones (SINCO), 2019.
- Eloundou, T., Manning, S., Mishkin, P., & Rock, D. (2023). *GPTs are GPTs: An early look at the labor market impact potential of large language models*. arXiv preprint arXiv:2303.10130.
