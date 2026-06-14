from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.db.deps import get_db

from app.models.chat_history import ChatHistory

from app.services.rag_service import ask_rag

from app.services.chat_history_service import save_chat

from fastapi import Depends


from app.services.conversation_service import (
    save_conversation
)

router = APIRouter()


@router.post("/chat")
def chat(
        question: str,
        db: Session = Depends(get_db)
):

    answer = ask_rag(
        question
    )

    save_conversation(
        db,
        question,
        answer["answer"]
    )

    return {
        "answer": answer
    }


@router.get("/history")
def get_history(
        db: Session = Depends(get_db)
):

    return db.query(
        ChatHistory
    ).order_by(
        ChatHistory.id.desc()
    ).all()