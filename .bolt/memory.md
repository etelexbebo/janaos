# Project memory

## Product intent & audience

- **JanaOS**: a personal, narrative "winter operating system" web app built for one user (جنى عبد الهادي, nicknamed "يجنا") — part gift, part exploration game. Content is intimate/playful (personal notes, WhatsApp chats, memories, a school-corridor "game").
- Primary language: Arabic (RTL) for all user-facing copy; UI/strings centralized in `src/data/janaos.ts`.
- Built in passes: this pass = OS shell + state architecture; later passes = Three.js 3D corridor game window and WhatsApp secret reply (`gameCompleted` flag reserved for this).
- Latest pass: comprehensive professional polish of the entire shell and all app windows (build verified clean).

## Brand personality & voice

## Visual design & UX direction

- Luxury dark winter theme with a **named, unified color system** ("midnight" and "frost" scales) replacing ad-hoc colors; consistent glass shadows and subtle glowing borders across all windows/cards; avoid generic "AI-cliché" cards.
- Full RTL: `dir="rtl"`, `lang="ar"`, **Cairo** Arabic font applied globally; layout builds correctly right-to-left on every screen.
- Boot/login: pulsing snowflake logo, smoother progress bar, soft fade+blur transitions between boot → login → desktop; glowing winter-gradient login button with hover micro-shake.
- Desktop: staggered one-by-one icon entrance animation; 5th locked icon has clearer lock state with rotating glow on open.
- Windows: true glass reflections, glowing focus dot in title bar, focus-driven shadow changes; edge-clamping on mobile when viewport resizes.
- Taskbar: elegant dropdown notifications panel, live Arabic clock/date, mute icon turns sky-blue when sound is on; window tabs.
- App interiors upgraded to match visual language: Notes, WhatsApp (header `marclieno👨‍💻` with online dot), Music player ("now playing" card with progress bar), secret folder (memory tabs with icons + transitions), corridor placeholder.
- Ambient snow/bokeh is a low-CPU Canvas effect respecting `prefers-reduced-motion`; no Three.js/WebGL in this pass.
- Icons: Lucide React; animations: Framer Motion; no sound-effect dependencies — custom Web Audio API utility (`src/lib/sfx.ts`) with mute toggle and autoplay-restriction handling.

## Decisions, constraints & rationale

- Stack: React + TypeScript + Vite + Tailwind + Framer Motion; `@/` path alias to `src/`.
- Desktop icons (5): `اقريني_الأول.txt` (Notes), `WhatsApp`, `Music Player` (tracks `هاتو فلوس الي عليكوووو`, `قمة الاحراج`; graceful fallback until `.mp3` files land in `public/audio/`), `المدرسة_سري 🔒` (password-gated, 3 memory tabs: `ذكرى الرحلة`, `الديش بارتي`, `ذكرى تالتة`), `ممر_المدرسة.exe`.
- Unlock progression: icon 5 stays locked until flags `notesOpened`, `whatsappFirstPathDone`, `musicOpened`, `schoolFolderUnlocked` are all true; then glow + unlock sound + `gameCompleted` flag.
- State: centralized store persisted to `localStorage`; hidden dev reset via `?dev=1` query param (also gates a temporary "Simulate Finish Game (Dev)" toggle in the corridor placeholder window).
- Sensitive values (folder password etc.): defined in `src/data/janaos.ts` — treat as editable config; never store or restate them in memory.
- Hard rule — data/content separation: all Arabic strings, audio paths, memory/chat scaffolds live in `src/data/janaos.ts`; components stay logic-only with clean TS types. Zero console errors expected on load. Note: BootLogin temporarily diverged from string imports during polish (restore if touched again).

## Open questions & assumptions

- Audio files for the two tracks not yet uploaded to `public/audio/`; UI shows a fallback until then.
- Three.js corridor game content deferred to a later pass; current window is a placeholder card.
- WhatsApp "secret reply" behavior (triggered by `gameCompleted`) not yet implemented.
- User may want palette temperature tweaks (warmer / more green) or a different Arabic font — offered, not yet requested.
- Assumed single-user/no-auth use; persistence via localStorage only (cleared by dev reset).