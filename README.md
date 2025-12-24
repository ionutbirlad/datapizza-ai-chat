# Datapizza 🍕 – Frontend Technical Test (MVP)

Questo repository contiene un MVP frontend + backend realizzato come test tecnico per la posizione di **Frontend Engineer**.

L’obiettivo del progetto è mostrare:

- integrazione frontend ↔ backend
- gestione di una chat con streaming NDJSON
- caricamento e gestione documenti PDF
- organizzazione del codice e scelte architetturali
- setup riproducibile tramite Docker

Il progetto è strutturato come **monorepo** ed è pensato per essere avviato con un singolo comando.

---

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

---

## Prerequisiti

- Docker (>= 24)
- Docker Compose (`docker compose`)
- (Opzionale) Node.js >= 18 per avviare il frontend senza Docker

---

## Avvio rapido (consigliato)

Dalla root del repository eseguire:

```bash
docker compose up --build
```

Questo comando:

- builda le immagini frontend e backend
- avvia entrambi i servizi
- configura la comunicazione tra frontend e backend

I servizi risultano disponibili ai seguenti indirizzi:

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8000

Il frontend utilizza un **proxy Vite** per inoltrare tutte le chiamate `/api/*` al backend, evitando problemi di CORS e configurazioni aggiuntive.

---

## Avvii successivi

Dopo la prima build, è sufficiente eseguire:

```bash
docker compose up
```

Il flag `--build` è necessario solo in caso di modifiche a:

- Dockerfile
- dipendenze (`package.json`, `pyproject.toml`, ecc.)

---

## Persistenza dei dati

Il backend utilizza il filesystem per la persistenza dei dati.  
Grazie ai volumi Docker configurati, i dati persistono tra riavvii dei container.

I dati vengono persi solo utilizzando esplicitamente:

```bash
docker compose down -v
```

---

## Backend

Il backend è un servizio **FastAPI** fornito come parte del test tecnico.

Espone endpoint REST e streaming NDJSON, tra cui:

- POST `/api/auth/login`
- POST `/api/documents`
- POST `/api/chat` (streaming NDJSON)
- GET `/api/chat`
- GET `/api/chat/{chat_id}`

---

## Frontend

Il frontend è sviluppato con:

- React
- TypeScript
- Vite
- React Router
- Zod (validazione input)

La UI è strutturata con:

- **layout globale**
- **layout guest (non autenticato)**
- **layout dedicato alla parte autenticata**

L’accesso alle rotte protette è gestito tramite **auth guard**.

---

## Architettura frontend e scelte implementative

### State management e provider

Lo stato globale è gestito tramite **Context API**, evitando l’uso di librerie esterne non strettamente necessarie.

Sono presenti provider dedicati per:

- **AuthProvider** – gestione autenticazione e auth guard
- **ChatProvider** – gestione chat, streaming NDJSON e stato correlato
- **ErrorProvider** – gestione centralizzata degli errori globali
- **UIProvider** – gestione UI globale (attualmente modale per upload documenti, estendibile a loader globali, toast, ecc.)

### Gestione errori

Gli errori sono suddivisi per livello:

- **validazione locale** (componenti, input, Zod)
- **errori di dominio** (risposte backend gestite nei provider)
- **errori globali** (rete, abort, 5xx) mostrati tramite UI globale

Questo approccio evita duplicazioni di logica e rende l’UI più coerente.

### Chat e streaming NDJSON

La chat utilizza streaming NDJSON gestito manualmente tramite `ReadableStream`.

Lo streaming è orchestrato dal `ChatProvider`, che espone un metodo dedicato per:

- invio messaggio
- ricezione incrementale dei chunk
- gestione abort
- sincronizzazione finale della lista chat

Con più tempo sarebbe stato possibile implementare una versione basata su **generator functions (`yield`)**, ma è stata evitata per semplicità e limiti di tempo.

### Rendering contenuti AI

Le risposte dell’AI supportano:

- Markdown
- HTML
- tabelle
- code block

Per questo sono state utilizzate **librerie esterne mirate** per:

- rendering Markdown
- rendering HTML
- sanitizzazione XSS

In generale si è cercato di **limitare l’uso di librerie esterne** solo ai casi realmente necessari.

### Upload documenti

Il caricamento dei PDF è gestito tramite:

- `FormData`
- validazione client-side
- gestione errori locali e globali
- UI dedicata tramite modale

Non è stato implementato un progress reale per l’upload, ma una struttura pronta per estensioni future.

---

## Organizzazione del codice

- struttura a cartelle per singolo componente
- ogni componente ha il proprio file CSS
- CSS scritto manualmente con approccio **mobile-first**
- naming convention **BEM**
- layout responsive
- tipi TypeScript organizzati in file separati sotto `types/`
- API divise in moduli separati (`authApi`, `documentsApi`, `chatsApi`, ecc.)

---

## Trade-off, limiti e miglioramenti futuri

- l’autenticazione non espone uno stato esplicito:  
  è stato utilizzato un **ping all’endpoint documents** come auth check
- l’endpoint `/api/chat/{chat_id}` non è stato utilizzato:  
  avendo già la lista chat completa in context, un refetch per selezione sarebbe stato superfluo
- non è presente una funzionalità di logout
- testing limitato (assenza di test unitari / e2e)
- UI/UX migliorabile (gestione chat molto lunghe, overflow, scrolling intelligente)
- Zod poteva essere evitato, ma è stato usato per rendere più robusta la validazione lato client
- maggiore cura del design con un Figma minimale avrebbe migliorato la qualità finale

Le funzionalità core richieste dal test sono comunque coperte; le feature mancanti (fact checking, lista documenti) sono state volutamente sacrificate per **rafforzare la struttura generale**.

---

## Uso di strumenti GenAI

L’uso di strumenti GenAI è stato consentito e utilizzato come supporto allo sviluppo, principalmente per:

- generare strutture iniziali
- chiarimenti architetturali
- debug e refinement

Le scelte finali e l’integrazione del codice sono state sempre controllate manualmente.  
Su richiesta è possibile fornire la history completa delle chat utilizzate durante lo sviluppo.

---

## Note finali

Il progetto è stato sviluppato con l’obiettivo di mostrare **approccio, ragionamento e qualità del codice**, più che una copertura esaustiva di tutte le feature possibili.
