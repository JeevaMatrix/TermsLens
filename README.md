# Read Before You Click

A local-only MVP that analyzes a pasted Terms & Conditions / Privacy Policy
using Gemini 2.5 Flash and shows a clean, plain-English breakdown: safety
score, data collected, hidden fees, cancellation/refund policy, and red flags.

No auth, no database, no deployment — just a FastAPI backend and a Vite/React
frontend running on your machine.

## Project structure

```
read-before-you-click/
├── backend/
│   ├── app.py              # FastAPI app, POST /analyze endpoint
│   ├── gemini_service.py    # Calls Gemini 2.5 Flash, validates JSON
│   ├── prompt.py             # Prompt sent to Gemini
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── App.css
        └── components/
            ├── InputBox.jsx
            ├── Results.jsx
            ├── ScoreCard.jsx
            └── Section.jsx
```

## 1. Get a Gemini API key

Go to https://aistudio.google.com/app/apikey and create a free API key.

## 2. Where to put the API key

Inside the `backend/` folder:

1. Copy `.env.example` to a new file named `.env` (same folder as `app.py`).
2. Open `backend/.env` and set:

```
GEMINI_API_KEY=your_actual_key_here
```

The backend loads this automatically via `python-dotenv` — you never put
the key in any frontend file, and it's never sent to the browser.

## 3. Run the backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # on Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app:app --reload
```

The API will be running at **http://localhost:8000**.
You can sanity-check it's alive by visiting http://localhost:8000 in a
browser — you should see `{"status": "ok", ...}`.

## 4. Run the frontend

In a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite will print a local URL, typically **http://localhost:5173**. Open it
in your browser.

## 5. Use it

1. Paste any Terms of Service or Privacy Policy text into the textarea.
2. Click **Analyze**.
3. Wait a couple of seconds while Gemini processes it — you'll see a
   loading spinner on the button.
4. Review the safety score, summary, and each detail card.

## Notes

- The backend calls `gemini-2.5-flash` with
  `response_mime_type="application/json"`, so Gemini is instructed to return
  raw JSON only (no markdown, no commentary).
- If Gemini's response is empty, malformed, or missing required fields, the
  backend returns HTTP 502 with a descriptive error message, which the
  frontend surfaces in a red error banner.
- Pasting empty/whitespace-only text and clicking Analyze returns HTTP 400
  from the backend (the Analyze button is also disabled client-side in
  this case).
- CORS is fully open (`allow_origins=["*"]`) since this is a local-only
  tool — do not deploy this configuration as-is to a public server.
