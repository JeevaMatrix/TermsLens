"""
FastAPI backend for "Read Before You Click".

Exposes a single endpoint:
    POST /analyze  { "text": "<terms and conditions text>" }

which calls Gemini 2.5 Flash and returns a structured JSON breakdown
of the document.

Run locally with:
    uvicorn app:app --reload
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from gemini_service import analyze_text

app = FastAPI(title="Read Before You Click API")

# Allow the local Vite dev server (and any local origin) to call this API.
# This is a local-only MVP, so a permissive CORS policy is acceptable here.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AnalyzeRequest(BaseModel):
    text: str = Field(..., description="Raw Terms & Conditions / Privacy Policy text")


@app.get("/")
def root():
    """Simple health check so it's obvious the backend is running."""
    return {"status": "ok", "service": "read-before-you-click backend"}


@app.post("/analyze")
def analyze(request: AnalyzeRequest):
    """
    Analyzes a pasted Terms & Conditions / Privacy Policy document.

    Returns the structured JSON produced by Gemini, or an appropriate
    HTTP error if the input is invalid or the Gemini call fails.
    """
    text = request.text.strip() if request.text else ""

    if not text:
        raise HTTPException(status_code=400, detail="Text cannot be empty.")

    try:
        result = analyze_text(text)
    except ValueError as exc:
        # Known, well-understood failure (bad/missing JSON, API error, etc.)
        raise HTTPException(status_code=502, detail=str(exc)) from exc
    except Exception as exc:  # pragma: no cover - safety net for anything unexpected
        raise HTTPException(
            status_code=500, detail=f"Unexpected server error: {exc}"
        ) from exc

    return result
