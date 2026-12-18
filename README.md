# AgroLingo — English for Agricultural Mechanization

Offline-first, trilingual (`uz` Latin, `en`, `ru`) English for Specific Purposes (CEFR A2–B1) learning platform tailored for Agricultural Mechanization university students, instructors, and parents/curators.

## Key Capabilities

- **8-Unit Technical Curriculum (24 Lessons)**: Farm machinery specifications, diesel engines, hydraulics & PTO, workshop tools, safety lockout, soil & crop operations, combine harvesting, and precision agriculture (GPS/drones/sensors).
- **Offline Animated Lessons + YouTube Fallback**: Interactive SVG machinery animations with synchronized trilingual subtitles, browser SpeechSynthesis narration, and quick check-ups when offline.
- **318 Technical Vocabulary Terms + SM-2 SRS Flashcards**: Phonetic IPA, examples, collocations, audio playback, personal custom deck, and False Friends & Traps glossary.
- **460+ Verified Question Bank + 64-Template Generator**: Deterministic/seeded practice generator with morphology validation (`a`/`an`, irregular plurals, verb conjugation), 11 interactive question types, and non-punitive 3-stage hints.
- **10 Educational AgriMech Games**: *Machine Match*, *Part Builder*, *Word Rocket*, *Fix the Tractor*, *Harvest Race*, *Sentence Builder*, *Safety Detective*, *Spelling Bee*, *AgriCrossword*, and *Quiz Duel*.
- **AgroTech Innovation Lab & Unit Projects**: SCAMPER improver, 5-slide pitch builder, pair collaboration mode, presentation view, and rubric self-assessment.
- **Role Portals**: Student workspace (`/app`), Teacher control center (`/teacher` with roster analytics, homework creator/grader, gradebook CSV export, custom bank, and group invite codes), and read-only Guardian portal (`/parent`).
- **100% Local-First Architecture**: Versioned `localStorage` adapter (`agrolingo:v1:`) with Zod validation, debounced persistence, JSON backup export/import, and optional cloud stubs (`SupabaseAdapter.stub.ts`, `FirebaseAdapter.stub.ts`).

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Use the pre-seeded demo profiles (`Azizbek Karimov`, `Madina Tursunova`, `Prof. Alisher Rakhimov`, `Dilnoza Karimova`) or create a new profile.

## Quality & Verification Commands

```bash
npm run typecheck
npm run i18n:check
npm test
npm run build
```

## License

MIT — see [LICENSE](./LICENSE).
