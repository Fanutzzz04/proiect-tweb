# Jurnal AI – Etapa 7: Formular și validare

https://share.gemini.google/V6Ku5T8RFuMs

## 1. Obiectivul etapei
Implementarea operațiilor CRUD complete (creare, citire, actualizare, ștergere) conectate la serverul local `json-server`, adăugarea unui formular controlat cu validare în interfață și pregătirea aplicației pentru verificarea automată (`tw.json` și atributele `data-testid`)[cite: 1, 2].

## 2. Interacțiuni cu AI-ul și mod de utilizare

### Prompt 1: Analiza cerințelor și planificarea pașilor
* **Întrebare / Cerere:** Analiza ghidului pentru Etapa 7 și explicarea pas cu pas a modificărilor necesare în proiect.
* **Răspunsul AI:** A structurat lucrarea în 8 pași clari: extinderea `api.js`, crearea componentei de formular controlat, conectarea funcțiilor `handleAdd`, `handleToggle` și `handleDelete` în `App.jsx`, stilizarea stărilor de eroare/dezactivare, adăugarea `tw.json` și `data-testid`, testarea și documentarea[cite: 2, 3, 5, 6, 8, 11].
* **Ce am aplicat și verificat:** Am folosit planul ca listă de verificare pe parcursul implementării.

### Prompt 2: Implementarea stratului de comunicare (`frontend/src/api.js`)
* **Întrebare / Cerere:** Ce trebuie scris în fișierul `api.js` pentru a centraliza cererile HTTP?
* **Răspunsul AI:** A furnizat implementarea funcției comune `request(path, options)` și a funcțiilor specifice pentru `GET`, `POST`, `PATCH` și `DELETE`[cite: 1, 2, 3].
* **Ce am adaptat și verificat:**
  * Am înlocuit ruta `/tasks` cu resursa specifică temei mele (ex: `/carti` / `/filme`)[cite: 2, 3].
  * Am verificat gestionarea răspunsului `204 No Content` la ștergere, pentru a evita eroarea de parsare JSON[cite: 3, 12].

### Prompt 3: Crearea formularului controlat și a validării (`TaskForm.jsx` / componenta proprie)
* **Decizii de implementare:**
  * Fiecare câmp folosește state React (`value` + `onChange`), iar formularul are atributul `noValidate`[cite: 1, 3, 4].
  * Validarea rulează înainte de trimitere și afișează mesajul în pagină (lângă formular), fără `alert()`[cite: 1, 4].
  * Butonul de trimitere este dezactivat cât timp cererea este în curs (`trimite === true`) pentru a preveni dublu-click-ul, iar câmpurile se golesc abia după ce `await onAdd(...)` se finalizează cu succes[cite: 4, 5].

## 3. Verificări efectuate manual
* **Validare la câmp gol:** La apăsarea butonului de adăugare fără text, apare mesajul de eroare, câmpul primește `aria-invalid="true"` (bordură roșie), iar în fila *Network* nu se trimite nicio cerere[cite: 4, 8].
* **Persistența datelor:** Elementele adăugate, bifate sau șterse se salvează în `db.json` și rămân neschimbate după reîncărcarea paginii (F5)[cite: 1, 9].
* **Tratarea erorilor de server:** La oprirea serverului API, apare mesajul `Failed to fetch`, iar textul introdus în formular nu se pierde[cite: 9, 10].
* **Verificare automată:** Am creat `tw.json` în rădăcina repository-ului și am verificat în consola browserului prezența tuturor atributelor `data-testid` din Tabelul 7.3[cite: 6, 7, 10].