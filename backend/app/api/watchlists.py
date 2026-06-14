from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.db.deps import get_db

from app.services.watchlist_service import (
    get_watchlists,
    add_watchlist,
    delete_watchlist
)

router = APIRouter()


@router.get("/")
def list_watchlists(
    db: Session = Depends(get_db)
):

    return get_watchlists(
        db
    )


@router.post("/")
def create_watchlist(
    symbol: str,
    db: Session = Depends(get_db)
):

    return add_watchlist(
        db,
        symbol
    )


@router.delete("/{watchlist_id}")
def remove_watchlist(
    watchlist_id: int,
    db: Session = Depends(get_db)
):

    return delete_watchlist(
        db,
        watchlist_id
    )