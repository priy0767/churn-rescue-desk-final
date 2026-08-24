import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

class CustomerData(BaseModel):
    account_name: str
    usage_drop_pct: int
    support_tone: str
    billing_status: str

@app.get("/health")
def health_check(): return {"status": "ok"}
