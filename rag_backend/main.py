import os
import shutil
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from rag_pipeline import get_rag_pipeline

app = FastAPI(title="FitCoach AI RAG Backend")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

@app.get("/")
async def root():
    return {"status": "ok", "message": "FitCoach AI RAG Backend is running"}

@app.post("/ingest")
async def ingest_pdf(file: UploadFile = File(...)):
    """
    Endpoint to upload and ingest a PDF into the RAG pipeline.
    """
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed")

    # Create temporary uploads directory
    os.makedirs("uploads", exist_ok=True)
    file_path = f"uploads/{file.filename}"
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    try:
        pipeline = get_rag_pipeline()
        pipeline.ingest_pdf(file_path)
        return {"status": "success", "message": f"Successfully ingested {file.filename}"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        # Cleanup uploaded file if needed
        # os.remove(file_path)
        pass

@app.post("/chat")
async def chat(request: ChatRequest):
    """
    Chat endpoint for RAG-based AI coaching.
    """
    try:
        pipeline = get_rag_pipeline()
        response = pipeline.get_response(request.message)
        return {"response": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
