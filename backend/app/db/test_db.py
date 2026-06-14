from sqlalchemy import create_engine
from app.core.config import settings

engine = create_engine(settings.DATABASE_URL)

try:
    conn = engine.connect()
    print("Connected Successfully!")
    conn.close()

except Exception as e:
    print(e)