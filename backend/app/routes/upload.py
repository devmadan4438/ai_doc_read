import os
from fastapi import APIRouter, UploadFile, File
from app.services.loader import load_document
from app.services.vector_store import create_vector_store
from app.core.config import UPLOAD_DIR

router = APIRouter()

@router.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    file_path = os.path.join(UPLOAD_DIR, file.filename)

    with open(file_path, "wb") as f:
        f.write(await file.read())

    docs = load_document(file_path)

    create_vector_store(docs, file.filename)

    return {"message": "File uploaded & processed successfully"}