from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.db.deps import get_db

from app.services.conversation_service import (
    get_conversations,
    get_conversation,
    delete_conversation,
    delete_all_conversations
)

router = APIRouter()


@router.get("/")
def history(
    db: Session = Depends(
        get_db
    )
):

    return get_conversations(
        db
    )


@router.get("/{conversation_id}")
def get_single_conversation(
    conversation_id: int,
    db: Session = Depends(
        get_db
    )
):

    conversation = get_conversation(
        db,
        conversation_id
    )

    if not conversation:

        raise HTTPException(
            status_code=404,
            detail="Conversation not found."
        )

    return conversation


@router.delete("/{conversation_id}")
def remove_conversation(
    conversation_id: int,
    db: Session = Depends(
        get_db
    )
):

    return delete_conversation(
        db,
        conversation_id
    )


@router.delete("/")
def remove_all_conversations(
    db: Session = Depends(
        get_db
    )
):

    return delete_all_conversations(
        db
    )