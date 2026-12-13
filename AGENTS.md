# AGENTS.md — ApplyFlow

## Project
ApplyFlow is a job application tracker for entry-level job seekers. It is also the owner's personal tracker and a portfolio piece, so it must be recruiter-ready and live.

**Current phase:** Build the MVP (v1.0) first. Do not build anything from v1.1+ until v1.0 is shipped.
**Current focus:** Feature 1, Chunk 1.1 (render an application list). Do not restart the project. Keep any existing working setup, routes and storage code. If adding a real application does not yet update the visible list, finish that vertical slice before integrating persistence.

## Working mode (how to help me)
- I write the first version of each feature myself. Do not give full working feature code.
- For each chunk: explain the expected behavior, break it into small implementation steps, and teach only the concepts needed now with tiny examples.
- When I'm stuck: look at my code and the exact problem, help me find the cause from evidence, and let me make the smallest fix myself. Do not rewrite unrelated code.
- No architecture for imaginary requirements. A working feature with an understandable commit matters more than a long checklist.
- After each feature: ask me to explain the data flow, then review my implementation and quiz me one question at a time.

## Stack (fixed)
React + Vite, JavaScript, React Router, plain CSS, localStorage, Vitest, Git/GitHub, GitHub Actions, Vercel.

**Excluded from MVP:** authentication, backend, database, Redux, TypeScript, Tailwind, Kanban, pagination, custom modal, settings, follow-ups. Use Context only if genuinely needed. No premature custom hooks.

## MVP scope (v1.0)
- Pages: Dashboard at `/` and Applications at `/applications`. Reuse the existing routing. Remove any empty Settings nav item, but keep useful code.
- Required fields: company, role, status, applied date. The ID is generated internally.
- Statuses: Applied, Interviewing, Offer, Rejected.
- Actions: add, view, edit, delete, change status.
- Dashboard: total applications, counts per status, and a link to Applications. No charts.
- Responsive UI, core tests, basic CI.
- Data lives in the current browser and origin only. There is no cross-device sync. Do not claim offline page loading unless it is implemented and tested.

## Data model
```js
{
  id: "generated-unique-id",   // crypto.randomUUID()
  company: "",
  role: "",
  status: "applied",           // applied | interviewing | offer | rejected
  appliedDate: "YYYY-MM-DD"    // local date, cannot be in the future
}
```
- Store the lowercase status values and show human-readable labels in the UI.
- Keep valid status values in `constants.js` and reuse them everywhere.
- Trim company and role. Validate date and status on create and edit.
- Preserve older optional fields when editing records.
- Never clear storage just to change the schema. Reuse existing real data or migrate it explicitly.

## Architecture rules
- State is the source of truth at runtime. localStorage is persistence only. Dashboard counts are derived from state, never stored as separate counters.
- Data flow: form event → validate → update applications array → UI re-renders → persist array.
- Keep state in the nearest common parent that can feed both pages (App or a shared layout).
- Use one storage key for applications.
- Use immutable updates (`map`, `filter`, spread). Use stable IDs as keys, never array indices.
- Keep the count logic as a pure function with a Vitest test.

Suggested structure (create files only when needed; keep existing equivalent files if they work):
```txt
src/
  main.jsx
  App.jsx
  index.css
  pages/        Dashboard.jsx, Applications.jsx
  components/   Navbar.jsx, ApplicationForm.jsx, ApplicationList.jsx
  lib/          storage.js, constants.js
README.md
```

## Build order and acceptance criteria
Work in this order. Do not skip a chunk unless its verification already passes. If a chunk runs over, split the chunk, not the project. Style with about 10 minutes of plain CSS per chunk.

**Feature 0: Confirm the existing setup (do not rebuild)**
- Dev server and production build work.
- Both routes and shared navigation work.
- Inspect the current state, storage code and form/list components. Commit or preserve existing work first.
- Done when both routes open and the next missing user-facing feature is identified.

**Feature 1: Add and display applications**
- 1.1 Render list: show a sample record (company, role, status, applied date). Show an empty state for an empty array. Verify: two records render, no records shows the empty state, no missing-key warnings.
- 1.2 Add form: four labeled fields and an Add button (controlled inputs, `onSubmit` with `preventDefault`, no form library). Status defaults to Applied and date to today's local date. Require trimmed company and role and a non-empty date. Show one clear error message. Future-date and status validation come in 3.2.
- 1.3 Connect form to list: a valid submit creates a record with a generated ID, appends it, and clears the form. Invalid submits add nothing. Refresh may still lose data at this stage.
- Commit: `feat: add and display applications`
- Gate: I can add a real application and see it immediately.

**Feature 2: Persistence**
- 2.1 Storage utility (`lib/storage.js`): load returns `[]` when the key is missing. Check that the parsed value is an array with the minimum record shape. If data is corrupt, fall back to `[]` and `console.warn`. Do not write on load, so recoverable data is not overwritten. Report write failures. Do not touch unrelated site storage. Add the first Vitest file covering round-trip, missing key, malformed JSON and wrong shape.
- 2.2 Connect to React: lazy `useState` initialization from the load function, and `useEffect` to save the latest valid array on change. Prevent the initial empty write. Skip the auto-write after a failed load until the user adds or changes a record. The UI must not crash or claim success on a failed load or save.
- Commit: `feat: persist applications in localStorage`
- Gate: add → display → refresh → still present.

**Feature 3: Complete CRUD**
- 3.1 Change status from the list using one update-by-ID handler that keeps the ID. Edit reuses it. Commit: `feat: update application status`
- 3.2 Edit: track the editing ID, reuse the add form with prefilled values, replace the matching record (do not append), and add Cancel. Add the future-date and status validation here. Commit: `feat: edit applications`
- 3.3 Delete: native `confirm()`, remove by ID with `filter`. Deleting the last record shows the empty state. Commit: `feat: delete applications`
- Gate: full CRUD and status changes work and persist.

**Feature 4: Dashboard**
- 4.1 Total and four status counts derived from the shared state, showing 0 when empty. Counts stay correct after add, status change or delete, and after a direct refresh of `/`. Commit: `feat: dashboard application summary`

**Feature 5: Presentable**
- 5.1 Plain-CSS responsive design: consistent spacing, typography and buttons/inputs. Table on desktop, stacked list or cards on mobile. No horizontal page scroll. Status badges, summary cards, and styled empty and validation states. No animations or redesign detour. Test at about 360px, 768px and 1280px.
- 5.2 Accessibility and QA: labels tied to inputs, clear control names, visible focus, readable contrast, and storage failure feedback. CRUD works by keyboard. Run `npm run build`, `npm run lint` and `npm test`, and fix failures. Commit: `style: polish and verify MVP`

**Feature 6: Ship v1.0**
- 6.1 Deploy: push to GitHub, deploy on Vercel, add a SPA rewrite only if needed. Add a GitHub Actions workflow (`npm ci`, lint, test, build) with a README badge. Verify both URLs directly and after refresh, run the full CRUD flow on production, and check that persistence works on the production origin.
- 6.2 README: problem, features, stack, setup, live demo, screenshots, data flow, browser-storage limitations and future upgrades. Screenshots use fictional data only. Tag `v1.0`. Commit: `docs: prepare ApplyFlow v1.0 release`

## v1.0 done checklist
- [ ] Both routes work locally and in production.
- [ ] Add, view, edit, delete and status change work end to end.
- [ ] Required fields are validated, with a useful empty state.
- [ ] Records survive refresh and navigation, and storage errors are handled safely.
- [ ] Dashboard counts match records.
- [ ] Responsive layout and keyboard use are verified.
- [ ] No avoidable console errors. Build, tests and CI pass.
- [ ] Repo and live demo are accessible, and the README matches the shipped features.
- [ ] I can explain the implementation independently.

## Roadmap after v1.0 (do NOT build before v1.0 ships)
- **v1.1 Usability:** case-insensitive company/role search; status filter + newest-first sort (pagination only if needed); optional job link and notes (old records must still load); opt-in fictional demo data (never overwrite without confirmation).
- **v1.2 Follow-ups:** `lastActivityDate` (falls back to `appliedDate` for old records; status changes update it, notes edits do not); stale rule: Applied or Interviewing with more than 7 calendar days since last activity, and Offer/Rejected never stale (test days 6, 7, 8; handle invalid dates); editable follow-up email with copy-to-clipboard and manual fallback; Settings page (configurable positive whole-number threshold, safe clear-data action).
- **v1.3 Engineering quality:** expand Vitest (storage, validation, CRUD helpers, search/filter/sort, follow-up boundaries); harden CI (PR triggers, dependency cache, fail on any lint/test error); targeted refactoring only where real duplication exists (e.g. `useApplications`); full corrupt-storage recovery UI.

## Hard rules
- Commit once per working feature, with the commit messages listed above.
- Verify before moving on. Mark a feature done only after its gate passes.
- Do not add dependencies, features or abstractions that the current chunk does not need.
- Never expose real application data in screenshots, demo data or the README.