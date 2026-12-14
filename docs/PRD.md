# PRD: StudySprint

Status: ready-for-agent

## Problem Statement

A student revising for a test rereads notes and spends as much time on material they know as on material they keep forgetting. **Users:** individual students who want to make their own question and answer cards and practise the weak ones first, on a laptop or a phone, without signing up.

## Solution

A small web app. The student creates decks, adds cards (front = question, back = answer) and studies a deck. Leitner boxes track how well each card is known, so weak cards come up first and a missed card comes back before the session ends.

## User Stories

1. As a student, I can create a deck, so that I can group cards by topic.
2. As a student, I can see a list of my decks, so that I can pick one.
3. As a student, I am stopped from creating two decks with the same name, so that I can tell them apart.
4. As a student, I can add a card to a deck, so that I can practise it.
5. As a student, I can edit a card, so that I can fix a mistake.
6. As a student, I can delete a card, so that I can remove one I no longer need.
7. As a student, I can see each card's box and the number of cards in each box, so that I know my progress.
8. As a student, I can study a deck with the weakest cards first, so that my time goes where it is needed.
9. As a student, I can flip a card to see the answer, so that I can check myself.
10. As a student, I can mark a card "Got it" or "Missed it", so that its box changes.
11. As a student, I see a missed card again in the same session, so that I finish only after getting every card right.

## Leitner Rules

1. Boxes are numbered 1 to 5. A new card is in box 1.
2. "Got it" moves the card up one box. A card in box 5 stays in box 5.
3. "Missed it" moves the card to box 1, from any box.
4. A study session contains every card in the deck. Order: lowest box first; within a box, oldest created first. The order is fixed when the session starts.
5. A missed card goes to the end of the session queue. It repeats until answered "Got it".
6. Every answer, including a repeat, applies rules 2 and 3 and is saved immediately. A card missed and then answered right ends in box 2.
7. The session ends when the queue is empty.
8. Editing a card does not change its box.

## Acceptance Criteria

**Decks**
- Saving a deck with an empty or spaces-only name shows "Deck name is required".
- Saving a deck name longer than 80 characters shows "Deck name must be 80 characters or fewer".
- Saving a name that matches an existing deck, ignoring case and surrounding spaces, shows "A deck with this name already exists".
- A saved deck appears in the deck list and is still there after reloading the page.

**Cards**
- Saving a card with an empty or spaces-only front shows "Front is required".
- Saving a card with an empty or spaces-only back shows "Back is required".
- A front of 201 characters is rejected with "Front must be 200 characters or fewer". The same applies to the back with "Back must be 200 characters or fewer". Exactly 200 characters is accepted.
- Leading and trailing spaces are removed before saving and before counting.
- A new card shows "Box 1".
- Editing a card follows the same rules as adding one.
- Deleting a card asks for confirmation, then removes it from the deck and from the counts.
- The deck page shows five counts, one per box, that add up to the number of cards.

**Study**
- In a deck with cards in boxes 3, 1 and 2, the box 1 card is shown first.
- The answer is hidden until the student flips the card. "Got it" and "Missed it" appear after the flip.
- A card answered "Missed it" appears again after the remaining cards.
- After the last card is answered "Got it", a finished message shows with a link back to the deck.
- Studying a deck with no cards shows "Add a card first".

**Layout: study first**
- The deck page shows "Study now" above the card list and forms.
- Each deck with cards has a "Study" button on the home page.
- Adding and managing cards are folded away. "Add a card" starts open when the deck is empty.
- Editing a card offers "Save" and "Cancel".

**Deck tiles**
- Decks show as tiles, two per row on wide screens, one on a phone.
- Each tile and the deck page show one progress bar: box 1 counts as 0%, box 5 as 100%, averaged over the cards.

**General**
- Every screen is usable at 375 px width.
- Validation happens on the server.

## Data Model

**decks**

| column | type | rule |
| --- | --- | --- |
| id | uuid | primary key |
| name | text | 1 to 80 characters, unique ignoring case |
| created_at | timestamptz | default now() |

**cards**

| column | type | rule |
| --- | --- | --- |
| id | uuid | primary key |
| deck_id | uuid | references decks, delete cascades |
| front | text | 1 to 200 characters |
| back | text | 1 to 200 characters |
| box | int | 1 to 5, default 1 |
| created_at | timestamptz | default now() |

Row level security is on for both tables with no policies. Only the server, using the secret key, reads and writes.

## Implementation Decisions

- Next.js App Router with TypeScript and Tailwind, deployed on Vercel. Data in Supabase Postgres.
- All database access happens in server code. Writes use server actions.
- Three screens: deck list, deck (cards and box counts), study.
- A pure Leitner module decides the next box, the study order and the session queue.
- A pure validation module validates deck names and cards and returns the messages above.
- Duplicate deck names are enforced by a unique index, so two simultaneous saves cannot both succeed.

## Testing Decisions

- Tests check behaviour through two seams: the Leitner module and the validation module. Both are pure, so no database or mocks are needed.
- Pages and database calls are checked by hand on the running app.
- Tooling: Vitest, run with `npm test`.

## Out of Scope

- Login, accounts, sharing between users
- Editing or deleting decks
- Images, rich text, import or export
- Statistics pages, charts, streaks, reminders
- Due dates or spaced scheduling between sessions
- AI features and any paid service

## Further Notes

There is no login, so anyone with the live URL can read and change all data. Acceptable for an assignment demo. Do not store anything private.

## Decisions from the grill

| Question | Recommended | Decided |
| --- | --- | --- |
| Edit or delete after creating | Add only | **Edit and delete cards** (decks: add only) |
| Session contents | All cards once | All cards |
| Wrong card in same session | Does not return | **Returns at the end** |
| Box after a correct repeat | Moves to box 2 | Moves to box 2 |
| Order within a box | Oldest first | Oldest first |
| Cards per box on deck page | Not shown | **Shown** |
| Duplicate deck names | Allowed | **Rejected** |
