# comenta

> Espacio de comentario de texto asistido por IA local.

**comenta** es una app web para hacer comentarios de texto con acompañamiento inteligente en tiempo real. El alumno trabaja con el texto fuente a la izquierda, redacta su comentario en el centro y recibe orientación, consejos y métricas a la derecha. La app no genera el comentario por él: le ayuda a construirlo mejor.

![comenta screenshot](docs/screenshot.png)

---

## ¿Qué es?

Una mezcla entre lector anotable, editor de escritura guiada y mentor lateral, especializada en comentario de texto. A diferencia de herramientas que generan el resultado casi terminado, **comenta** acompaña la elaboración paso a paso.

```
┌─────────────────┬──────────────────────┬──────────────────┐
│   TEXTO FUENTE  │    MI COMENTARIO     │   ACOMPAÑANTE    │
│                 │                      │                  │
│  Visor con      │  Editor libre o por  │  Ahora           │
│  numeración de  │  apartados:          │  → hints en      │
│  líneas         │  · Introducción      │    tiempo real   │
│                 │  · Tema              │                  │
│  Highlights     │  · Estructura        │  Consejos        │
│  por colores    │  · Análisis          │  → metodología   │
│                 │  · Conclusión        │                  │
│  Selección →    │                      │  Métricas        │
│  enviar al      │  Contador de         │  → 4 indicadores │
│  editor         │  palabras            │                  │
│                 │                      │  Preguntar       │
│  Anotaciones    │  Citas insertables   │  → chat libre    │
└─────────────────┴──────────────────────┴──────────────────┘
```

---

## Stack

- **Frontend:** Vite + React 18 + TypeScript
- **Estilos:** Tailwind CSS
- **Estado:** Zustand
- **Layout:** react-resizable-panels
- **IA:** [Ollama](https://ollama.com) (local, sin API keys, sin servidor)
- **PDF:** pdfjs-dist
- **DOCX:** mammoth

Sin backend. Todo corre en el navegador.

---

## Prerequisitos

### Node.js
Se necesita Node.js ≥ 18. Con [nvm](https://github.com/nvm-sh/nvm):

```bash
nvm install 24
nvm use 24
```

### Ollama

```bash
# Instalar Ollama desde https://ollama.com
ollama serve
ollama pull llama3.2      # o cualquier modelo que prefieras
```

---

## Instalación

```bash
git clone https://github.com/gafapa/comentador.git
cd comentador
npm install
npm run dev
```

Abrir en el navegador: [http://localhost:5173](http://localhost:5173)

---

## Uso

### 1. Cargar el texto fuente
Arrastra un **PDF**, **DOCX** o **TXT** al panel izquierdo, o haz clic en "Pegar texto directamente" para pegar texto libre.

### 2. Leer y anotar
- Los números de línea aparecen automáticamente
- **Selecciona cualquier fragmento** para ver la toolbar flotante:
  - Colorea la línea (amarillo / verde / azul / rosa)
  - Envía el fragmento al editor como cita

### 3. Escribir el comentario
Elige entre dos modos:
- **Libre** — texto corrido
- **Por apartados** — bloques separados (Introducción, Tema, Estructura, Análisis, Conclusión) que puedes reordenar

El contador de palabras permite fijar un objetivo y ver el progreso.

### 4. Acompañante (panel derecho)

| Pestaña | Qué hace |
|---|---|
| **Ahora** | Hints contextuales automáticos mientras escribes (debounce 1.5s) |
| **Consejos** | Sugerencias metodológicas según el apartado activo |
| **Métricas** | 4 indicadores en tiempo real + análisis AI con un clic |
| **Preguntar** | Chat libre con Ollama — tiene contexto del texto y del comentario |

### 5. Métricas

Las métricas se calculan con dos capas:

- **Heurísticas** (instantáneas, siempre activas): analizan el texto localmente sin IA
- **Análisis IA** (bajo demanda): botón "Analizar con IA" en la pestaña Métricas

| Métrica | Qué evalúa |
|---|---|
| **Tema** | ¿Se formula una idea central abstracta? |
| **Estructura** | ¿Hay organización y conectores lógicos? |
| **Evidencias** | ¿Se citan fragmentos del texto fuente? |
| **Conclusión** | ¿El cierre sintetiza e interpreta? |

---

## Scripts

```bash
npm run dev        # servidor de desarrollo en localhost:5173
npm run build      # build de producción en dist/
npm run preview    # previsualizar el build
npm run typecheck  # verificar tipos TypeScript
```

---

## Estructura del proyecto

```
src/
├── types/
│   ├── document.ts        # SourceDocument, SourceLine, Fragment
│   ├── annotation.ts      # Annotation, HighlightColor
│   ├── editor.ts          # EditorBlock, EditorMode, StructuredBlockId
│   └── ai.ts              # Metric, AhoraHint, ChatMessage, AIContext
├── store/
│   ├── documentStore.ts   # documento cargado, líneas, highlights, fragmentos
│   ├── editorStore.ts     # modo, bloques, citas, wordcount
│   ├── aiStore.ts         # modelos Ollama, hints, métricas, chat
│   └── uiStore.ts         # tab activo, dark mode, selección
├── services/
│   ├── pdfService.ts      # extracción de texto con pdfjs-dist
│   ├── docxService.ts     # extracción con mammoth
│   ├── ollamaService.ts   # fetch wrapper + streaming NDJSON
│   └── metricsService.ts  # heurísticas síncronas
├── hooks/
│   ├── useMetrics.ts      # actualización automática de métricas
│   └── useAhoraDebounce.ts # hints automáticos con debounce 1.5s
├── utils/
│   ├── constants.ts       # colores, bloques, sugerencias, URL Ollama
│   ├── textUtils.ts       # conteo de palabras, generación de IDs
│   └── promptBuilder.ts   # construcción de prompts para Ollama
└── components/
    ├── layout/
    │   └── RootLayout.tsx  # PanelGroup con 3 columnas redimensionables
    ├── left/               # LeftPanel, DocumentUploader, DocumentViewer, SelectionToolbar
    ├── center/             # CenterPanel, FreeEditor, StructuredEditor, EditorBlock, WordCounter
    └── right/              # RightPanel + tabs Ahora/Consejos/Métricas/Preguntar
```

---

## Privacidad

Todo el procesamiento ocurre localmente:
- El texto nunca sale del navegador
- La IA es Ollama, que corre en tu propia máquina
- No hay telemetría ni conexiones externas

---

## Licencia

MIT
