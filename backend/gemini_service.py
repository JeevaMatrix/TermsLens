"""
Gemini service layer.

Responsible for:
- Loading the Gemini API key from environment variables (.env file)
- Calling Gemini 2.5 Flash with response_mime_type="application/json"
- Safely parsing and validating the returned JSON
- Raising clear, catchable errors for the FastAPI layer to translate
  into proper HTTP responses
"""

import json
import os

from dotenv import load_dotenv
from google import genai
from google.genai import types

from prompt import build_prompt

# Load variables from backend/.env into the process environment.
load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    # Fail loudly and immediately on startup rather than on the first request,
    # so misconfiguration is obvious right away.
    raise RuntimeError(
        "GEMINI_API_KEY is not set. Create a backend/.env file "
        "(see .env.example) and set GEMINI_API_KEY=your_key_here."
    )

# Single shared client for the lifetime of the process.
_client = genai.Client(api_key=GEMINI_API_KEY)

MODEL_NAME = "gemini-3.1-flash-lite"

# The exact keys the frontend expects. Used to validate Gemini's response
# so we never hand a malformed payload to the frontend.
REQUIRED_KEYS = [
    "company_name",
    "overall_score",
    "verdict",
    "reading_time_saved",
    "key_points",
    "data_collected",
    "hidden_fees",
    "cancellation_policy",
    "refund_policy",
    "red_flags",
    "why_use",
    "why_not_use",
]

# Every field that should render as a bullet list on the frontend.
LIST_KEYS = {
    "key_points",
    "data_collected",
    "hidden_fees",
    "cancellation_policy",
    "refund_policy",
    "red_flags",
    "why_use",
    "why_not_use",
}


def analyze_text(document_text: str) -> dict:
    """
    Sends the document text to Gemini 2.5 Flash and returns the parsed,
    validated JSON result.

    Raises:
        ValueError: if the Gemini call fails, or the response is missing,
                    not valid JSON, or missing required fields.
    """
    prompt = build_prompt(document_text)

    try:
        response = _client.models.generate_content(
            model=MODEL_NAME,
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                temperature=0.2,
            ),
        )
    except Exception as exc:  # network errors, auth errors, quota errors, etc.
        raise ValueError(f"Gemini API request failed: {exc}") from exc

    raw_text = getattr(response, "text", None)
    if not raw_text or not raw_text.strip():
        raise ValueError("Gemini returned an empty response.")

    # Defensive cleanup: even though we request pure JSON, occasionally
    # models wrap output in code fences. Strip them if present.
    cleaned = raw_text.strip()
    if cleaned.startswith("```"):
        cleaned = cleaned.strip("`")
        # Remove a leading language tag like "json\n" if present.
        if cleaned.lower().startswith("json"):
            cleaned = cleaned[4:]
        cleaned = cleaned.strip()

    try:
        data = json.loads(cleaned)
    except json.JSONDecodeError as exc:
        raise ValueError(
            "Gemini did not return valid JSON. Please try again."
        ) from exc

    if not isinstance(data, dict):
        raise ValueError("Gemini response was valid JSON but not an object.")

    missing = [key for key in REQUIRED_KEYS if key not in data]
    if missing:
        raise ValueError(f"Gemini response is missing fields: {missing}")

    # Normalize list fields so the frontend never has to guard against
    # a string being returned where a list was expected.
    for key in LIST_KEYS:
        value = data.get(key)
        if isinstance(value, str):
            data[key] = [] if value.strip().lower() == "not mentioned" else [value]
        elif not isinstance(value, list):
            data[key] = []

    return data
