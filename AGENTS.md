# Agent Guidelines for Foot Lab AI

## Commands
```bash
npm run dev          # Dev server on port 3000
npm run build        # Production build
npm run preview      # Preview build
```
**Note:** No tests/linting configured. Set `GEMINI_API_KEY` in `.env.local` before running.

## Code Style

**Imports:** Import React with named imports. Services use `.js` extension (mixed TS/JS codebase).
```typescript
import React, { useState } from 'react';
import { generateFootReport } from './services/footReportService.js';
```

**Naming:** Components/Types: `PascalCase`, functions/vars: `camelCase`, handlers: `handle` prefix

**Types:** Define in `types.ts`. Use `React.FC`, `useRef<HTMLInputElement>(null)`, strict typing

**Error Handling:** Try/catch async ops, log `console.error('[Service] Error:', error)`, provide humorous Chinese error messages, implement mock fallbacks

**Comments:** Chinese for user-facing, JSDoc for exports, minimal inline comments

**Styling:** Tailwind utilities, blue theme (`#0052D9`), mobile-first, inline styles only

**AI:** Use `@google/genai` with schema validation, mock fallback on failure (see `getMockReport()`)

## Project Notes
- Root-level `.ts`/`.tsx` files (no `src/`), `ai/` for providers, `services/` for logic
- Entertainment app - maintain playful tone, Chinese UI, no auth, client-side only
