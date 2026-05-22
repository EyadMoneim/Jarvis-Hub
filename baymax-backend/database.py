from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os
from dotenv import load_dotenv

load_dotenv()

# رابط قاعدة البيانات بتاعك
SQLALCHEMY_DATABASE_URL = os.getenv("DATABASE_URL")

# 👇 السطر ده هو اللي هيحل المشكلة
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, 
    pool_pre_ping=True,  # بيعمل Test سريع للاتصال قبل ما يبعت الداتا
    pool_recycle=1800    # بيقفل الاتصال ويفتحه بجديد كل نص ساعة عشان السيرفر ميفصلوش فجأة
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()