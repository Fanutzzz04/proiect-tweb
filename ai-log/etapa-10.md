# AI Log — Etapa 10: Baza de date MariaDB, Categorii și CRUD complet

https://share.gemini.google/vQi2gQdloz59

## 1. Obiectivul etapei
Migrarea persistenței aplicației **SynthHub** de la stocarea în memorie la o bază de date relațională **MariaDB 11.4** rulată prin Docker Compose, adăugarea tabelei de relații `categorii` (cheie străină `categorie_id`), securizarea interogărilor SQL împotriva SQL injection și completarea fluxului CRUD (creare, afișare, editare, ștergere) în interfața React.

---

## 2. Configurarea mediului Docker și MariaDB (Windows 10 IoT LTSC)
* **Problemă întâlnită:** Pe Windows 10 IoT Enterprise LTSC (build 19044), instalarea Docker Desktop a fost blocată inițial de lipsa funcției `Virtual Machine Platform` și de inițializarea WSL 2 (`Starting the Docker Engine...`).
* **Soluție aplicată cu ajutorul AI:**
  * Activarea funcțiilor Windows `Microsoft-Windows-Subsystem-Linux` și `VirtualMachinePlatform` prin `dism.exe` din PowerShell cu drepturi de Administrator, urmată de actualizarea kernel-ului (`wsl --update`) și resetarea distribuțiilor interne Docker.
  * Pornirea containerului `synthub-db` (`mariadb:11.4`) cu `docker compose up -d` și verificarea stării `healthy`.
  * Validarea schemei (`database/schema.sql`) și a datelor inițiale printr-o interogare `LEFT JOIN` între `synthuri` și `categorii` direct în container, confirmând diacriticele UTF-8, valorile booleene (`0`/`1`) și tratarea cazului `NULL` pentru înregistrările fără categorie.

---

## 3. Backend (Node.js + Express + `mysql2`) și Securitate SQL
* **Modificări implementate:**
  * Configurarea conexiunii la MariaDB (`backend/src/db.js`) folosind variabile de mediu din `.env` (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`).
  * Adăugarea rutei `GET /categorii` (`backend/src/routes/categorii.js`) și actualizarea rutelor `GET`, `POST`, `PUT`, `DELETE` pentru `/synthuri` cu interogări parametrizate (`?`) și validarea cheii străine `categorie_id`.
* **Testare și verificare:**
  * Am întâmpinat diferențe de sintaxă la escaparea ghilimelelor între PowerShell și Git Bash, rezolvate prin rularea testelor `curl` în terminalul Git Bash din VS Code.
  * Am verificat explicit protecția împotriva SQL injection prin trimiterea unui payload malițios (`x'); DROP TABLE synthuri; --`) la `POST /synthuri` (salvat ca simplu șir de caractere, cod `201`, tabela rămânând intactă) și prin testarea unui ID invalid în URL (`/synthuri/1%20OR%201=1` → cod `400`).

---

## 4. Integrarea în Frontend (React)
* **Modificări implementate:**
  * **`frontend/src/api.js` & `tw.json`:** Adăugarea funcției `fetchCategorii()` și actualizarea configurației `tw.json` cu ruta categoriilor și `categorie_id` în `sample`.
  * **`frontend/src/components/SynthForm.jsx`:** Transformarea formularului într-o componentă refolosibilă (pentru adăugare și editare) cu selector pentru categorie (`data-testid="form-categorie_id"`) și bifă pentru status (`data-testid="form-owned"`).
  * **`frontend/src/pages/SynthuriPage.jsx`:** Încărcarea în paralel a sintetizatoarelor și categoriilor prin `Promise.all`, afișarea elementelor noi la începutul listei și păstrarea componentelor existente din etapele anterioare (Hero, căutare, filtrare pe tip de sinteză, sortare).
  * **`frontend/src/components/SynthCard.jsx`:** Afișarea etichetei categoriei (`synth.categorie_nume`) lângă badge-ul tipului de sinteză.
  * **`frontend/src/pages/SynthDetaliuPage.jsx`:** Adăugarea butoanelor **Editează** (`data-testid="detail-edit"`) și **Șterge** (`data-testid="detail-delete"`), integrarea formularului de editare inline (`PUT /synthuri/:id`) și păstrarea funcționalităților existente (coș, conversie EUR/RON, demo YouTube, accesorii).

---

## 5. Verificare finală și versionare Git
* Testarea completă în browser (`http://localhost:5173`) a fluxului **Adăugare → Editare → Repornire server Node + Refresh (F5) → Ștergere**, confirmând persistența datelor în MariaDB.
* Configurarea fișierului `.gitignore` din rădăcină pentru a exclude fișierele sensibile `.env` și `backend/.env` înainte de `git add` și `git push`, păstrând în repository doar șabloanele `.env.example` și `backend/.env.example`.