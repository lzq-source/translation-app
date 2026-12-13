\# Translation App



A full-stack translation web app: Vue 3 frontend with an Express backend that proxies the Baidu Translate API (credentials stay server-side).



\## Tech Stack



\- \*\*Frontend\*\*: Vue 3 (single-file components), Vite 7, TypeScript, Tailwind CSS (via @tailwindcss/vite), axios

\- \*\*Backend\*\*: Node.js + Express 5, md5 request signing, environment-based credentials (dotenv)



\## Project Structure



```

translation-app/

├── frontend/   # Vue 3 + Vite + TypeScript single-page app

│   └── src/

│       ├── components/   # TranslationInput / TranslationResult

│       ├── services/     # translationService.js (API calls)

│       └── utils/        # clipboard helper

└── backend/    # Express API proxy (server.js)

&#x20;   └── .env.example

```



\## Getting Started



\### Backend



```bash

cd backend

npm install

cp .env.example .env   # fill in your Baidu Translate APP\_ID / SECRET\_KEY

npm start

```



\### Frontend



```bash

cd frontend

npm install

npm run dev

```



\## Notes



\- API credentials are read from environment variables (`BAIDU\_APP\_ID`, `BAIDU\_SECRET\_KEY`) and never exposed to the browser.

\- The frontend is a single-page app without Vue Router / Pinia by design — input and result components communicate through a small service layer.

