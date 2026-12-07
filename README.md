# SyntHub
A web application for browsing hardware synthesizers, managing a personal wishlist, and exploring studio accessories.

## Data model
| Field | Type | Notes |
| --- | --- | --- |
| title | text | required, max 100 chars |
| owned | boolean | wishlist toggle from the list, default false |
| synthesis_type | fixed values | Analog, Digital, Modular, Hybrid, FM, Groovebox |
| brand | text / relation | Moog, Sequential, Korg, Arturia, Roland, Elektron, Waldorf, Novation, ASM, Make Noise, Teenage Engineering |
| price | number | optional, EUR (converted automatically to RON via daily exchange rate) |
| polyphony | text | optional (e.g., 6 voci (Polifonic)) |
| year | number | optional, release/generation year |
| image | text | optional, local path (`/images/...`) or URL |
| youtubeId | text | optional, official YouTube demo ID |
| description | text | optional, short product presentation |
| user | relation | the owner of the item (from week 11) |

Initial sample data used across early stages:
1. Korg Minilogue xd, active, Analog
2. Roland JU-06A, done, Digital
3. Behringer Neutron, active, Modular

## AI usage
| Tool | Used for |
| --- | --- |
| Gemini | CSS Grid & Editorial Boutique layout, HTML structure, JS array logic, Vite & React setup, REST API integration, controlled forms, React Router, CSS Modules, Express backend, cart, wishlist, and EUR/RON currency conversion |

Details per stage: see the `ai-log/` folder.

## How to run
Open two terminals in the repository root:

Terminal 1 — start the Express REST API (port `3001`):
```bash
cd backend && npm install && npm run dev
```

Terminal 2 — start the Vite dev server (port `5173`):
```bash
cd frontend && npm install && npm run dev
```

Then open the address printed in the terminal (`http://localhost:5173`). Make sure `frontend/.env` exists (based on `frontend/.env.example`) with `VITE_API_URL=http://localhost:3001` and `backend/.env` (optional, based on `backend/.env.example`) with `PORT=3001` and `CORS_ORIGIN=http://localhost:5173`.

## Stage 2: data logic
Plain JavaScript, no DOM. `echipamente.js` holds the array and the functions that read and change it. Results are printed in the browser console (F12).

## Stage 3: Vite and React project
The app now lives in `frontend/`, built with Vite. The data from stage 2 moved into the main component; the list is still printed raw.

## Stage 4: components
The list is rendered from the data through dedicated components: `SynthList` receives the whole array and renders one card per item, while `SynthCard` receives a single item through props and displays it.

## Stage 5: local state and events
The list lives in React state. Toggling and deleting work from the page, and the counters update automatically. A button in the header switches between light and dark mode using `data-theme` on `html`.

## Stage 6: data from a mock API
Hardcoded data was moved out of React into `frontend/db.json` and served via `json-server` (`npm run api`). All `fetch` calls are isolated in `frontend/src/api.js` using the base URL from `VITE_API_URL`, with dedicated loading and error states in the UI.

## Stage 7: controlled forms and saving to API
New synthesizers can be added through a controlled form (`SynthForm`). Inputs are validated before submission (rejecting empty titles, titles over 100 characters, invalid synthesis types, or malformed YouTube URLs) with inline feedback. Valid submissions send a `POST` request via `api.js` to persist the item, updating the list immediately without a page reload.

## Stage 8: routing, detail pages, and CSS Modules
Client-side routing is implemented with `react-router-dom` inside a shared `Layout` component (header, theme toggle, persistent cart drawer, floating wishlist button, and footer). Routes include:
- `/` — main showroom page with hero section, filtering/sorting catalog, and the add-instrument form
- `/synthuri/:id` — synthesizer detail page with specs, official YouTube demo, and recommended studio accessories
- `/accesorii/:id` — detail page for studio accessories
- `/wishlist` — personal wishlist synced with the API
- `/istorie` — interactive timeline of synthesizer history
- `/despre` — showroom & atelier presentation
- `*` — custom 404 page (`NotFoundPage`)

All components and pages use dedicated `.module.css` files, while `index.css` holds only global tokens and shared utility classes. All required `data-testid` attributes are preserved.

## Stage 9: own backend
`json-server` and `frontend/db.json` are gone. The API is a custom Express 5 server in `backend/` (`src/app.js` separated from `src/server.js`), exposing all five REST routes under `/synthuri` (`GET /`, `GET /:id`, `POST /`, `PATCH /:id`, `DELETE /:id`) plus `/health`, server-side validation with a field whitelist (`src/validation.js`), CORS configured for `http://localhost:5173`, a 404 handler, and centralized error middleware. `frontend/src/api.js` reads `{ error }` messages directly from server responses. Data is kept in memory and resets on server restart.

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: forms, validation, and POST requests
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [ ] Stage 10: MariaDB and full CRUD

## Checklist Stage 1
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S1-R1 | README: description, fields, sample data, how to run | [README.md](https://github.com/Fanutzzz04/proiect-tweb/blob/main/README.md) | read |
| S1-R2 | AI usage section | [README.md](https://github.com/Fanutzzz04/proiect-tweb/blob/main/README.md) | read |
| S1-R3 | AI log for stage 1 | [etapa-01.md](https://github.com/Fanutzzz04/proiect-tweb/blob/main/ai-log/etapa-01.md) | read |
| S1-R4 | header, form (text + select), 3 cards with own data | [mockup/index.html](https://github.com/Fanutzzz04/proiect-tweb/blob/main/mockup/index.html) | open the page |
| S1-R5 | finished card looks different | [mockup/style.css](https://github.com/Fanutzzz04/proiect-tweb/blob/main/mockup/style.css) | look at the card |
| S1-R6 | 2 columns on desktop, 1 under 700px | [mockup/style.css](https://github.com/Fanutzzz04/proiect-tweb/blob/main/mockup/style.css) | resize < 700px |
| S1-R7 | visible focus, readable dark theme | [mockup/style.css](https://github.com/Fanutzzz04/proiect-tweb/blob/main/mockup/style.css) | Tab; dark mode |
| S1-R8 | commit "Stage 1" pushed | [Commit history](https://github.com/Fanutzzz04/proiect-tweb/commits/main) | commit history |

## Checklist Stage 2
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S2-R1 | JS file linked, logs on page load | [mockup/index.html](https://github.com/Fanutzzz04/proiect-tweb/blob/main/mockup/index.html) | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | [mockup/echipamente.js](https://github.com/Fanutzzz04/proiect-tweb/blob/main/mockup/echipamente.js) | read |
| S2-R3 | list, count, search, add, toggle, delete | [mockup/echipamente.js](https://github.com/Fanutzzz04/proiect-tweb/blob/main/mockup/echipamente.js) | console output |
| S2-R4 | add rejects empty name and invalid tag | [mockup/echipamente.js](https://github.com/Fanutzzz04/proiect-tweb/blob/main/mockup/echipamente.js) | last 2 console lines |
| S2-R5 | original array unchanged after add | [mockup/echipamente.js](https://github.com/Fanutzzz04/proiect-tweb/blob/main/mockup/echipamente.js) | console line |
| S2-R6 | README Stage 2 section + AI log | [README.md](https://github.com/Fanutzzz04/proiect-tweb/blob/main/README.md), [etapa-02.md](https://github.com/Fanutzzz04/proiect-tweb/blob/main/ai-log/etapa-02.md) | read |
| S2-R7 | commit "Stage 2" pushed | [Commit history](https://github.com/Fanutzzz04/proiect-tweb/commits/main) | commit history |

## Checklist Stage 3
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S3-R1 | npm run dev starts without errors | [frontend/package.json](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/package.json) | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | [frontend/src/App.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/App.jsx) | edit data, save |
| S3-R3 | data from README, not from the example | [frontend/src/App.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/App.jsx) | compare with README |
| S3-R4 | stage 1 styles reused | [frontend/src/App.css](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/App.css) | look at the page |
| S3-R5 | node_modules ignored, build passes | [frontend/.gitignore](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/.gitignore) | npm run build |
| S3-R6 | README Stage 3 section + AI log | [README.md](https://github.com/Fanutzzz04/proiect-tweb/blob/main/README.md), [etapa-03.md](https://github.com/Fanutzzz04/proiect-tweb/blob/main/ai-log/etapa-03.md) | read |
| S3-R7 | commit "Stage 3" pushed | [Commit history](https://github.com/Fanutzzz04/proiect-tweb/commits/main) | commit history |

## Checklist Stage 4
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S4-R1 | 2+ components in src/components/ | [frontend/src/components/](https://github.com/Fanutzzz04/proiect-tweb/tree/main/frontend/src/components) | open folder |
| S4-R2 | card receives data through props | [frontend/src/components/SynthCard.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/components/SynthCard.jsx) | read |
| S4-R3 | map + key={id}, no console warnings | [frontend/src/components/SynthList.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/components/SynthList.jsx) | F12, Console |
| S4-R4 | message for empty list | [frontend/src/components/SynthList.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/components/SynthList.jsx) | set array to [] |
| S4-R5 | state changes the card look | [frontend/src/components/SynthCard.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/components/SynthCard.jsx) | toggle a flag |
| S4-R6 | README Stage 4 section + AI log | [README.md](https://github.com/Fanutzzz04/proiect-tweb/blob/main/README.md), [etapa-04.md](https://github.com/Fanutzzz04/proiect-tweb/blob/main/ai-log/etapa-04.md) | read |
| S4-R7 | commit "Stage 4" pushed | [Commit history](https://github.com/Fanutzzz04/proiect-tweb/commits/main) | commit history |

## Checklist Stage 5
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S5-R1 | list kept in useState | [SynthuriPage.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/pages/SynthuriPage.jsx) | read |
| S5-R2 | toggling changes state and card look | [SynthuriPage.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/pages/SynthuriPage.jsx), [SynthCard.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/components/SynthCard.jsx) | click a checkbox |
| S5-R3 | delete removes the item | [SynthuriPage.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/pages/SynthuriPage.jsx), [SynthCard.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/components/SynthCard.jsx) | click Delete |
| S5-R4 | counters derived, not in state | [SynthuriPage.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/pages/SynthuriPage.jsx) | toggle, watch counters |
| S5-R5 | immutable updates (no push, splice, assignment) | [SynthuriPage.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/pages/SynthuriPage.jsx) | read |
| S5-R6 | light / dark toggle: state + data-theme on html | [Layout.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/components/Layout.jsx), [index.css](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/index.css) | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log | [README.md](https://github.com/Fanutzzz04/proiect-tweb/blob/main/README.md), [etapa-05.md](https://github.com/Fanutzzz04/proiect-tweb/blob/main/ai-log/etapa-05.md) | F12, Console |
| S5-R8 | commit "Stage 5" pushed | [Commit history](https://github.com/Fanutzzz04/proiect-tweb/commits/main) | commit history |

## Checklist Stage 6
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S6-R1 | npm run api starts, route shows JSON | [frontend/package.json](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/package.json), [frontend/db.json](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/db.json) | open `localhost:3001/synthuri` |
| S6-R2 | data no longer in React code | [SynthuriPage.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/pages/SynthuriPage.jsx) | search for hardcoded data |
| S6-R3 | loading message while waiting | [SynthuriPage.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/pages/SynthuriPage.jsx) | run API with `--delay 4000` |
| S6-R4 | error message when API is down | [SynthuriPage.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/pages/SynthuriPage.jsx) | stop `npm run api`, refresh page |
| S6-R5 | fetch only in api.js, URL from env | [frontend/src/api.js](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/api.js), [frontend/.env.example](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/.env.example) | search project for fetch |
| S6-R6 | README Stage 6 section + AI log | [README.md](https://github.com/Fanutzzz04/proiect-tweb/blob/main/README.md), [etapa-06.md](https://github.com/Fanutzzz04/proiect-tweb/blob/main/ai-log/etapa-06.md) | read docs |
| S6-R7 | commit "Stage 6" pushed | [Commit history](https://github.com/Fanutzzz04/proiect-tweb/commits/main) | commit history |

## Checklist Stage 7
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S7-R1 | controlled form inputs (`value` + `onChange`) | [frontend/src/components/SynthForm.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/components/SynthForm.jsx) | read, type in inputs |
| S7-R2 | client-side validation with error message | [frontend/src/components/SynthForm.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/components/SynthForm.jsx) | submit empty or >100 chars |
| S7-R3 | `POST` request in `api.js` persists item | [frontend/src/api.js](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/api.js), [frontend/db.json](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/db.json) | add synth, refresh page |
| S7-R4 | list and counters update after add | [SynthuriPage.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/pages/SynthuriPage.jsx) | submit valid form |
| S7-R5 | form resets and disables submit while saving | [frontend/src/components/SynthForm.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/components/SynthForm.jsx) | submit with API `--delay` |
| S7-R6 | error handled if `POST` fails | [SynthForm.jsx](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/components/SynthForm.jsx) | stop API, submit form |
| S7-R7 | README Stage 7 section + AI log | [README.md](https://github.com/Fanutzzz04/proiect-tweb/blob/main/README.md), [etapa-07.md](https://github.com/Fanutzzz04/proiect-tweb/blob/main/ai-log/etapa-07.md) | read docs |
| S7-R8 | commit "Stage 7" pushed | [Commit history](https://github.com/Fanutzzz04/proiect-tweb/commits/main) | commit history |

## Checklist Stage 8
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S8-R1 | header navigation changes page without reload | [`App.jsx`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/App.jsx), [`Layout.jsx`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/components/Layout.jsx) | click links, watch Network |
| S8-R2 | click on an item opens its detail page | [`SynthCard.jsx`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/components/SynthCard.jsx), [`SynthDetaliuPage.jsx`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/pages/SynthDetaliuPage.jsx) | click a title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | [`SynthDetaliuPage.jsx`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/pages/SynthDetaliuPage.jsx) | refresh `/synthuri/1`, open `/synthuri/999` |
| S8-R4 | unknown URL shows the app 404 page | [`App.jsx`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/App.jsx), [`NotFoundPage.jsx`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/pages/NotFoundPage.jsx) | open `/ceva` |
| S8-R5 | each component has its `.module.css`; `index.css` only shared styles | [`components/`](https://github.com/Fanutzzz04/proiect-tweb/tree/main/frontend/src/components), [`pages/`](https://github.com/Fanutzzz04/proiect-tweb/tree/main/frontend/src/pages), [`index.css`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/index.css) | read |
| S8-R6 | `data-testid` attributes from tables 7.3 and 8.2; detail route `/<resource>/:id` | [`Layout.jsx`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/components/Layout.jsx), [`SynthCard.jsx`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/components/SynthCard.jsx), [`SynthDetaliuPage.jsx`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/pages/SynthDetaliuPage.jsx), [`NotFoundPage.jsx`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/pages/NotFoundPage.jsx) | `querySelector` in the console |
| S8-R7 | README Stage 8 section + AI log | [`README.md`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/README.md), [`ai-log/etapa-08.md`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/ai-log/etapa-08.md) | read |
| S8-R8 | commit "Stage 8" pushed | [`commits/main`](https://github.com/Fanutzzz04/proiect-tweb/commits/main) | commit history |

## Checklist Stage 9
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S9-R1 | `npm run dev` in `backend/` starts the API on 3001 | [`backend/package.json`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/backend/package.json), [`server.js`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/backend/src/server.js) | run it, open `/health` |
| S9-R2 | all five routes answer with the right codes | [`routes/synthuri.js`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/backend/src/routes/synthuri.js) | `curl` commands |
| S9-R3 | invalid data returns 400 with a clear message | [`validation.js`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/backend/src/validation.js) | `POST` with empty title |
| S9-R4 | React app works with `json-server` removed | [`frontend/package.json`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/package.json), [`api.js`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/api.js) | stop everything but backend |
| S9-R5 | no CORS errors in the browser console | [`app.js`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/backend/src/app.js) | open browser console |
| S9-R6 | README Stage 9 section + AI log | [`README.md`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/README.md), [`ai-log/etapa-09.md`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/ai-log/etapa-09.md) | read |
| S9-R7 | commit `"Stage 9"` pushed | [`commits/main`](https://github.com/Fanutzzz04/proiect-tweb/commits/main) | commit history |


## Checklist Stage 10

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S10-R1 | three tables with primary and foreign keys | [`database/schema.sql`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/database/schema.sql) | read |
| S10-R2 | data survives server and container restart | [`docker-compose.yml`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/docker-compose.yml) | restart, refresh |
| S10-R3 | list shows the category name via JOIN | [`routes/synthuri.js`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/backend/src/routes/synthuri.js) | open the list |
| S10-R4 | add, edit, toggle, delete from the UI | [`SynthDetaliuPage.jsx`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/pages/SynthDetaliuPage.jsx) | try each |
| S10-R5 | no SQL built from client values | [`routes/synthuri.js`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/backend/src/routes/synthuri.js) | search for `${` in queries |
| S10-R6 | `.env` not on GitHub, app user is not root | [`.gitignore`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/.gitignore), [`backend/.env.example`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/backend/.env.example) | repo file list |
| S10-R7 | compose up starts the DB, down -v resets it | [`docker-compose.yml`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/docker-compose.yml) | run both |
| S10-R8 | README Stage 10 section + AI log | [`README.md`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/README.md), [`ai-log/etapa-10.md`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/ai-log/etapa-10.md) | read |
| S10-R9 | commit `"Stage 10"` pushed | [`commits/main`](https://github.com/Fanutzzz04/proiect-tweb/commits/main) | commit history |

## Checklist Stage 11

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S11-R1 | registration creates account, DB stores only `$2b$` bcrypt hash | [`routes/auth.js`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/backend/src/routes/auth.js), [`database/schema.sql`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/database/schema.sql) | register, check MariaDB `users` |
| S11-R2 | login with wrong credentials returns 401 with generic message | [`routes/auth.js`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/backend/src/routes/auth.js) | try wrong email / password |
| S11-R3 | protected route without token returns 401 | [`middleware/auth.js`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/backend/src/middleware/auth.js), [`app.js`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/backend/src/app.js) | `curl /synthuri` without token |
| S11-R4 | two users see different lists | [`routes/synthuri.js`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/backend/src/routes/synthuri.js), [`AdminStocPage.jsx`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/pages/AdminStocPage.jsx) | login with two accounts |
| S11-R5 | 404 on another user's item for read, edit, and delete | [`routes/synthuri.js`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/backend/src/routes/synthuri.js) | `curl` GET/PATCH/DELETE with other id |
| S11-R6 | `user_id` comes only from `req.user.id` | [`routes/synthuri.js`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/backend/src/routes/synthuri.js) | inspect SQL queries |
| S11-R7 | page reload keeps session, logout closes it | [`AuthContext.jsx`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/auth/AuthContext.jsx), [`Layout.jsx`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/frontend/src/components/Layout.jsx) | refresh page, click `Ieșire` |
| S11-R8 | README Stage 11 section + AI log | [`README.md`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/README.md), [`ai-log/etapa-11.md`](https://github.com/Fanutzzz04/proiect-tweb/blob/main/ai-log/etapa-11.md) | read |
| S11-R9 | commit `"Stage 11"` pushed | [`commits/main`](https://github.com/Fanutzzz04/proiect-tweb/commits/main) | commit history |




