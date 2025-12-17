# Datapizza 🍕 – Frontend Technical Test (MVP)

Questo repository contiene un MVP frontend + backend realizzato come test tecnico per la posizione di **Frontend Engineer**.

L’obiettivo del progetto è mostrare:

- integrazione frontend ↔ backend
- gestione di una chat con streaming NDJSON
- caricamento e visualizzazione documenti
- organizzazione del codice e scelte architetturali
- setup riproducibile tramite Docker

Il progetto è strutturato come **monorepo** ed è pensato per essere avviato con un singolo comando.

## Struttura del progetto

- **frontend/** – Frontend React (Vite + TypeScript)
- **backend/** – Backend FastAPI (fornito)
- **docker-compose.yml** – Orchestrazione dei servizi
- **README.md** – Questo file
- **LICENSE**
- **.gitignore**
- **eslint.config.js**
- **.prettierrc**
- **.prettierignore**

## Prerequisiti

- Docker (>= 24)
- Docker Compose (`docker compose`)
- (Opzionale) Node.js >= 18 per avviare il frontend senza Docker

## Avvio rapido (consigliato)

Dalla root del repository eseguire:

docker compose up --build

Questo comando:

- builda le immagini frontend e backend
- avvia entrambi i servizi
- configura la comunicazione tra frontend e backend

I servizi risultano disponibili ai seguenti indirizzi:

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000

Il frontend utilizza un **proxy Vite** per inoltrare tutte le chiamate `/api/*` al backend, evitando problemi di CORS e configurazioni aggiuntive.

## Avvii successivi

Dopo la prima build, è sufficiente eseguire:

docker compose up

Il flag `--build` è necessario solo in caso di modifiche a:

- Dockerfile
- dipendenze (`package.json`, `pyproject.toml`, ecc.)

## Persistenza dei dati

Il backend utilizza il filesystem per la persistenza dei dati.  
Grazie ai volumi Docker configurati, i dati persistono tra riavvii dei container e comandi `docker compose down` / `up`.

I dati vengono persi solo utilizzando esplicitamente:

docker compose down -v

## Backend

Il backend è un servizio **FastAPI** fornito come parte del test tecnico.

Espone endpoint REST e streaming NDJSON, tra cui:

- POST `/api/auth/login`
- POST `/api/documents`
- POST `/api/chat` (streaming NDJSON)
- GET `/api/chat`
- GET `/api/chat/{chat_id}`

Il codice backend è contenuto nella cartella `backend/` ed è eseguito tramite Docker.

## Frontend

Il frontend è sviluppato con:

- React
- TypeScript
- Vite
- React Router
- Zod (validazione degli input)

Il frontend comunica con il backend esclusivamente tramite endpoint `/api/*`, senza utilizzare URL assoluti, grazie al proxy di sviluppo.

## Tooling

- ESLint (flat config)
- Prettier
- Docker / Docker Compose

Le configurazioni di linting e formatting sono centralizzate nella root della repository.

## Stato del progetto

Al momento il progetto include:

- setup monorepo
- setup Docker completo
- integrazione frontend ↔ backend
- login mock
- caricamento documenti
- base UI frontend

Le funzionalità rimanenti (chat streaming NDJSON, evidenziazione PDF, storico chat) sono in corso di implementazione e verranno documentate nei prossimi commit.

## Note finali

L’uso di strumenti GenAI è stato consentito e utilizzato come supporto allo sviluppo (debug, chiarimenti, refinement), mantenendo sempre il controllo delle scelte implementative.

Per ulteriori dettagli tecnici, consultare i README specifici presenti nelle cartelle `frontend/` e `backend/`.
