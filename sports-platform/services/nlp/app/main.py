from fastapi import FastAPI

app = FastAPI(title="NLP Service")


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/transcribe")
def transcribe_stub():
    # Placeholder endpoint; integrate Faster-Whisper later
    return {"text": "stub", "segments": []}


@app.post("/keywords")
def keywords_stub():
    # Placeholder endpoint; integrate KeyBERT+spaCy later
    return {"keywords": []}





