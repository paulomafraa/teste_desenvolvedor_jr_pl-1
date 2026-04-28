import sys
from dotenv import load_dotenv

load_dotenv()
sys.path = sys.path + ["./app"]

from fastapi import FastAPI
from pydantic import BaseModel
from services.llm_service import LLMService

app = FastAPI()
llm_service = LLMService()

class TextData(BaseModel):
    text: str
    lang: str

@app.get("/")
async def health_check():
    return {"message": "API is running"}

@app.post("/summarize")
async def summarize(data: TextData):
    summary = llm_service.summarize_text(data.text, data.lang)
    return {"summary": summary}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)