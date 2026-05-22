from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    department: Optional[str] = None
    role: str = "student"

class UserResponse(BaseModel):
    id: str
    name: str
    email: str
    role: str
    created_at: datetime
    bio: Optional[str] = None
    profile_image: Optional[str] = None
    cover_image: Optional[str] = None

    class Config:
        from_attributes = True

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str
    user_id: str
    name: str

class PostBase(BaseModel):
    title: str
    content: str
    category: str

class PostCreate(PostBase): pass

# 🛡️ الإضافة الجديدة: هيكل بيانات التعديل
class PostUpdate(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None
    category: Optional[str] = None

class PostResponse(PostBase):
    id: str
    author_id: str
    author_name: str
    created_at: datetime
    class Config: from_attributes = True

class CommentCreate(BaseModel):
    content: str

class CommentResponse(BaseModel):
    id: str
    content: str
    author_name: str
    created_at: datetime
    class Config: from_attributes = True

class UserUpdate(BaseModel):
    name: Optional[str] = None
    bio: Optional[str] = None
    role: Optional[str] = None 
    profile_image: Optional[str] = None
    cover_image: Optional[str] = None