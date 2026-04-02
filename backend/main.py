import random
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from grammar import correct_grammar
from dotenv import load_dotenv
import os

load_dotenv()

CROSS_ORIGIN = os.getenv('WEB_APP_URL')

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[CROSS_ORIGIN],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/check")
def check(text: str = Query(..., min_length=1)):
    result = correct_grammar(text)
    return {"result": result}
