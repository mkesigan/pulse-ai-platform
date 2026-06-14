from sqlalchemy.orm import Session

from app.models.watchlist import Watchlist


def get_watchlists(
        db: Session
):

    return (
        db.query(
            Watchlist
        )
        .order_by(
            Watchlist.id.desc()
        )
        .all()
    )


def add_watchlist(
        db: Session,
        symbol: str
):

    item = Watchlist(
        symbol=symbol.upper()
    )

    db.add(item)

    db.commit()

    db.refresh(item)

    return item


def delete_watchlist(
        db: Session,
        watchlist_id: int
):

    item = (
        db.query(
            Watchlist
        )
        .filter(
            Watchlist.id == watchlist_id
        )
        .first()
    )

    if item:

        db.delete(
            item
        )

        db.commit()

    return item