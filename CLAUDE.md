# Project Context

## Overview
This is the default repository for hoythasse, linked to: https://github.com/hoythasse/default.git

Main project: **BikeRepairPro** - A step-by-step bicycle repair guide web app

## Progress Log
- 2026-02-01: Repository created and cloned to Desktop
- 2026-02-01: BikeRepairPro app created with full MVP features:
  - React + TypeScript + Vite + Tailwind CSS
  - 9 complete repair guides with step-by-step instructions
  - Tool glossary with 18 tools
  - Diagnostic tool for symptom-based repair suggestions
  - Mobile-responsive design with swipe gestures
  - Progress tracking with localStorage
  - Wake Lock API for keeping screen on

## Project Structure
```
bike-repair-app/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Route pages (Home, Library, Detail, Tools, Diagnostic)
│   ├── data/           # Repair guides and tool data
│   ├── hooks/          # Custom React hooks
│   ├── context/        # App state context
│   └── utils/          # Helper functions
```

## Lessons Learned
- Vite 7+ requires Node.js 20.19+; use Vite 5 for Node 20.11.1 compatibility
- Use `import type` for TypeScript type-only imports when verbatimModuleSyntax is enabled
- Tailwind v4 uses `@import "tailwindcss"`, but v3 uses `@tailwind base/components/utilities`

## Current State
- MVP complete with all 9 repair guides
- Dev server runs at http://localhost:5173
- Ready for testing and iteration
- Placeholder images need to be replaced with real photos

## Key Decisions
- **Tech Stack**: Vite 5 + React 18 + TypeScript + Tailwind CSS 3
- **Data Storage**: Static TypeScript files (no backend needed for MVP)
- **Progress Tracking**: localStorage for user progress
- **No Authentication**: Public content, no user accounts in MVP

## Commands
```bash
cd bike-repair-app
npm run dev      # Start development server
npm run build    # Production build
npm run preview  # Preview production build
```

## Notes
- PRD document: bike-repair-app-prd.md
- All 9 repair guides have detailed content (steps, warnings, tips, troubleshooting)
- Images are placeholders (SVG icons) - need real photos for production
