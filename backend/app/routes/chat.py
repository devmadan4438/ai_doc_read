from fastapi import APIRouter
from fastapi.responses import StreamingResponse

from pydantic import BaseModel
from app.services.vector_store import load_vector_store
from app.services.reg_chain import build_qa_chain
import time

router = APIRouter()

# Chat Session
chat_sessions = {}

class Query(BaseModel):
    question: str
    filename: str
    session_id: str

@router.post("/ask")
async def ask_question(query: Query):
    vectorstore = load_vector_store(query.filename)

    qa_chain = build_qa_chain(vectorstore)

    # get history
    history = chat_sessions.get(query.session_id, "")
    history = history[-2000:]

    result = qa_chain.invoke({
        "question": query.question,
        "chat_history": history
    })

     # update history
    new_history = history + f"\nUser: {query.question}\nAI: {result}"
    chat_sessions[query.session_id] = new_history

    return {
        "answer": result
    }

@router.post("/ask-stream")
def ask_stream(req: BaseModel):
    vectorstore = load_vector_store(req.filename)
    chain = build_qa_chain(vectorstore)

    history = chat_sessions.get(req.session_id, "")
    history = history[-2000:]
    
    def generate():
        full_answer = ""

        for chunk in chain.stream({
            "question": req.question,
            "chat_history": history
        }):
            full_answer += chunk
            yield chunk
            time.sleep(0.02)

        # save history after complete
        chat_sessions[req.session_id] = (
            history + f"\nUser: {req.question}\nAI: {full_answer}"
        )

    return StreamingResponse(generate(), media_type="text/plain")