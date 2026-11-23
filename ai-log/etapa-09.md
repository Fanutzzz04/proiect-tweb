# Jurnal AI – Etapa 9: Backend propriu (Node.js și Express)

## 1. Obiectivul etapei
Înlocuirea serverului de test `json-server` cu un API REST propriu dezvoltat în Node.js și Express (`backend/`), implementarea validării datelor pe server, configurarea CORS și actualizarea frontend-ului pentru a afișa mesajele de eroare returnate de server.

## 2. Ce am realizat cu ajutorul AI
* **Structurarea proiectului backend:** Crearea directorului `backend/` cu `"type": "module"` în `package.json`, configurarea scripturilor `start` și `dev` (`node --watch src/server.js`), precum și a fișierelor `.env.example` și `.gitignore`.
* **Separarea responsabilităților (`app.js` vs `server.js`):** Configurarea middleware-urilor (`cors()`, `express.json()`), a rutei de verificare `/health`, a rutării modulare și a tratării centralizate a erorilor (404 și 500) în `app.js`, separat de pornirea serverului pe portul `3001` în `server.js`.
* **Implementarea rutelor REST:** Crearea routerului Express pentru cele 5 operații CRUD (`GET /`, `GET /:id`, `POST /`, `PATCH /:id`, `DELETE /:id`) cu stocarea temporară a datelor în memorie și coduri HTTP corespunzătoare (`200`, `201`, `204`, `400`, `404`).
* **Validarea pe server:** Implementarea funcției de validare cu listă albă de câmpuri (ignorarea câmpurilor necunoscute precum `id`), verificarea tipurilor de date, a lungimii textului și a valorilor permise (sincronizate cu `constants.js` din frontend), inclusiv suportul pentru validare parțială la `PATCH`.
* **Integrarea cu frontend-ul și curățarea proiectului:** Actualizarea funcției `request` din `frontend/src/api.js` pentru a citi și propaga câmpul `body.error`, urmată de ștergerea `frontend/db.json` și eliminarea dependenței `json-server` din `frontend/package.json`.

## 3. Verificare și testare
* Am oprit `json-server` și am pornit serverul Express cu `npm run dev` pe `http://localhost:3001`.
* Am testat rutele API-ului independent de interfață folosind comenzi `curl` (listare `200`, creare validă `201`, creare invalidă cu titlu gol `400`, accesare ID inexistent `404` și ștergere `204`).
* Am verificat aplicația React în browser (`http://localhost:5173`), confirmând lipsa erorilor CORS în consolă și afișarea mesajelor de eroare venite de la server în interfață.

## 4. Decizii și adaptări proprii
* Am adaptat denumirea fișierului de rute, prefixul URL, câmpurile obiectelor și valorile fixe din `validation.js` pentru a corespunde exact structurii datelor din proiectul meu.
* Am sincronizat valorile permise pe server cu constantele din frontend și cu datele de test din `tw.json` pentru a asigura compatibilitatea completă.