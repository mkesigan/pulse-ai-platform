from sqlalchemy.orm import Session

from app.models.conversation import Conversation


def save_conversation(
        db: Session,
        question: str,
        answer: str
):

    conversation = Conversation(
        question=question,
        answer=answer
    )

    db.add(
        conversation
    )

    db.commit()

    db.refresh(
        conversation
    )

    return conversation


def get_conversations(
        db: Session
):

    return (
        db.query(
            Conversation
        )
        .order_by(
            Conversation.id.desc()
        )
        .all()
    )


def get_conversation(
        db: Session,
        conversation_id: int
):

    return (
        db.query(
            Conversation
        )
        .filter(
            Conversation.id ==
            conversation_id
        )
        .first()
    )


def delete_conversation(
        db: Session,
        conversation_id: int
):

    conversation = (
        db.query(
            Conversation
        )
        .filter(
            Conversation.id ==
            conversation_id
        )
        .first()
    )

    if conversation:

        db.delete(
            conversation
        )

        db.commit()

    return {
        "message":
        "Conversation deleted."
    }


def delete_all_conversations(
        db: Session
):

    db.query(
        Conversation
    ).delete()

    db.commit()

    return {
        "message":
        "All conversations deleted."
    }