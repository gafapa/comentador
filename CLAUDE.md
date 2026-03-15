# comenta

App web de comentario de texto asistido por IA local (Ollama).

## Stack
- Vite + React 18 + TypeScript + Tailwind CSS + Zustand
- IA: Ollama vía fetch a `http://localhost:11434`
- Sin backend — SPA pura

## Dev

```bash
# Node está en nvm (x86_64 vía Rosetta)
NODE=/Users/pablo/.nvm/versions/node/v24.11.1/bin/node
NPM_CLI=$(dirname $NODE)/../lib/node_modules/npm/bin/npm-cli.js
PATH="$(dirname $NODE):$PATH" $NODE "$NPM_CLI" run dev
```

O usar el launch.json: `.claude/launch.json` → puerto 5173.

## Prerequisito Ollama
```bash
ollama serve
ollama pull llama3.2  # o cualquier modelo
```

## Estructura
```
src/
├── types/          Tipos TypeScript
├── store/          documentStore | editorStore | aiStore | uiStore
├── services/       pdfService | docxService | ollamaService | metricsService
├── hooks/          useMetrics (heurísticas) | useAhoraDebounce (IA)
├── utils/          constants | textUtils | promptBuilder
└── components/
    ├── left/       LeftPanel — visor con numeración, highlights, fragmentos
    ├── center/     CenterPanel — editor libre o por bloques
    └── right/      RightPanel — tabs: Ahora | Consejos | Métricas | Preguntar
```

## Flujo clave
1. Sube PDF/DOCX o pega texto → panel izquierdo
2. Selecciona texto → toolbar flotante (colorear / enviar al editor)
3. Escribe en editor central (libre o por bloques)
4. Panel derecho: hints automáticos (debounce 1.5s), métricas heurísticas en tiempo real
5. Tab Métricas → botón "Analizar con IA" para análisis completo
6. Tab Preguntar → chat libre con Ollama
