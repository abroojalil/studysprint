# 01: App skeleton, create and list decks

**What to build:** A student opens the app, creates a deck and sees it in the list. Saved in Supabase.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Next.js, TypeScript, Tailwind and Vitest set up; `npm test`, `npm run lint`, `npm run build` pass
- [ ] SQL for both tables, RLS on, unique deck name ignoring case, in `supabase/schema.sql`
- [ ] Deck name validation with tests (required, max 80, trimmed)
- [ ] Duplicate name shows "A deck with this name already exists"
- [ ] Decks persist after reload
