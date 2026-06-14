from pydantic import BaseModel


class NewsRequest(BaseModel):
    symbol: str


class NewsResponse(BaseModel):

    id: int

    symbol: str

    title: str

    content: str

    source: str

    class Config:
        from_attributes = True