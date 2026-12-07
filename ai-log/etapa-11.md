# AI Log — Etapa 11: Autentificare JWT și Separarea Zonei de Administrare

https://share.gemini.google/xbDq9z2kVxDI

## 1. Obiectiv
Implementarea sistemului complet de autentificare cu JWT (`bcryptjs` + `jsonwebtoken`) și separarea datelor pe utilizatori în MariaDB, păstrând magazinul public accesibil tuturor vizitatorilor și restricționând operațiile de administrare a stocului (adăugare, editare, ștergere) strict la utilizatorii autentificați.

## 2. Ce a fost implementat cu asistență AI

### Bază de date (`database/schema.sql`)
* Actualizarea tabelei `users` cu parole hash-uite cu bcrypt (cost 10) pentru conturile demo (`ana@synthub.local`, `bogdan@synthub.local`) și contul propriu (`istratestefan752@gmail.com`).
* Împărțirea sintetizatoarelor inițiale pe `user_id` diferiți pentru a verifica izolarea datelor între utilizatori.

### Backend (`backend/src/`)
* **`server.js`**: validare obligatorie la pornire pentru `JWT_SECRET` (minimum 32 de caractere).
* **`middleware/auth.js`**: middleware-ul `requireAuth`, care verifică antetul `Authorization: Bearer <token>`, validează semnătura JWT și atașează `req.user`.
* **`routes/auth.js`**: rutele `POST /auth/register`, `POST /auth/login` și `GET /auth/me` (cu validări și mesaje generice la erori de autentificare).
* **`routes/synthuri.js`**: eliminarea `DEMO_USER_ID` și filtrarea tuturor operațiilor CRUD exclusiv după `req.user.id`.
* **`routes/catalog.js`**: rută separată publică, doar citire (`GET /catalog` și `GET /catalog/:id`), pentru afișarea magazinului către vizitatori fără autentificare.
* **`app.js`**: montarea `/auth`, `/catalog`, `/categorii` și protejarea rutei `/synthuri` prin `requireAuth`.

### Frontend (`frontend/src/`)
* **`api.js`**: salvarea token-ului în `localStorage`, atașarea automată a header-ului `Authorization: Bearer`, deconectare automată la răspuns `401`, plus funcțiile `login`, `register`, `fetchMe`, `fetchCatalog` și `fetchCatalogSynth`.
* **`auth/AuthContext.jsx` & `auth/ProtectedRoute.jsx`**: context global de autentificare și protejarea rutelor private (`/admin`, `/wishlist`).
* **`pages/LoginPage.jsx`, `pages/RegisterPage.jsx`, `pages/AuthForm.module.css`**: formulare controlate cu validare client-side și afișarea erorilor serverului, fără expunerea datelor conturilor demo în interfața de login.
* **`pages/AdminStocPage.jsx`**: panou dedicat de administrare a stocului (`/admin`), accesibil doar după autentificare, pentru adăugare, actualizare disponibilitate și ștergere.
* **`pages/SynthuriPage.jsx`, `pages/SynthDetaliuPage.jsx`, `components/Layout.jsx`, `components/SynthCard.jsx`**: separarea clară între magazinul public (navigare, filtrare, coș) și acțiunile de gestiune (vizibile exclusiv când `user` este autentificat).

## 3. Probleme întâmpinate și cum au fost rezolvate

1. **Eroare Docker Compose la citirea `.env` (`DB_ROOT_PASSWORD is missing`, apoi caracter `@"` pe linia 1)**
   * *Cauză:* Fișierul `.env` din rădăcină fusese suprascris cu variabilele backend-ului și apoi scris cu o sintaxă PowerShell care a introdus `@"` în fișier.
   * *Soluție:* Refacerea curată a `.env` din rădăcină separat de `backend/.env`, urmată de `docker compose down -v` și `docker compose up -d`.

2. **Backend-ul refuza pornirea (`JWT_SECRET lipsește sau e prea scurt`)**
   * *Cauză:* `JWT_SECRET` nu era prezent în `backend/.env`, iar `node --watch` nu reîncarcă automat modificările din `.env`.
   * *Soluție:* Completarea `backend/.env` cu un secret generat de 96 de caractere și repornirea manuală a serverului.

3. **Erori de import în Vite (`./auth/AuthContext.jsx` negăsit și `fetchCatalog` neexportat)**
   * *Cauză:* Fișierele noi din `frontend/src/auth/` nu fuseseră încă create la momentul actualizării `main.jsx`, iar `api.js` nu conținea încă exporturile publice.
   * *Soluție:* Crearea `AuthContext.jsx` și `ProtectedRoute.jsx` în `frontend/src/auth/` și actualizarea completă a `frontend/src/api.js`.

4. **Autentificare eșuată pentru `istratestefan752@gmail.com` (`Email sau parolă greșită`)**
   * *Cauză:* La inserarea prin PowerShell cu ghilimele duble, caracterele `$` din hash-ul bcrypt (`$2b$10$...`) au fost interpretate ca variabile PowerShell goale, corupând hash-ul