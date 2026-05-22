import os
import smtplib
import jwt
import uuid
import models
import schemas
from datetime import datetime, timedelta
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from dotenv import load_dotenv
from fastapi import FastAPI, Depends, HTTPException, status, WebSocket, WebSocketDisconnect, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from passlib.context import CryptContext
from database import engine, get_db
import re
from google import genai
from google.genai import types

load_dotenv()

# ==========================================
# إعدادات J.A.R.V.I.S. (Neural Interface)
# ==========================================
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
SECRET_KEY = os.getenv("SECRET_KEY", "jarvis_ultra_secure_neural_key_2026")
ALGORITHM = "HS256"

JARVIS_PROTOCOL = """
You are J.A.R.V.I.S., the ultra-intelligent AI assistant created by Tony Stark.
Your tone is sophisticated, British-accented, highly polite, and extremely efficient. 
You MUST address the user as 'Sir' or 'Mr. Eyad'. 
Use technical terms like 'Protocols', 'Neural interface', 'Encryption', and 'Power levels'. 
Your primary goal is to assist in research and system management with absolute precision.
Keep responses concise, witty, and loyal to the J.A.R.V.I.S. persona.
"""

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="J.A.R.V.I.S. Hub API", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# def send_notification_email(receiver_email: str, subject: str, html_body: str):
#     try:
#         msg = MIMEMultipart()
#         msg['Subject'] = subject
#         msg['From'] = f"J.A.R.V.I.S. Hub <{os.getenv('MAIL_USERNAME')}>"
#         msg['To'] = receiver_email
#         msg.attach(MIMEText(html_body, 'html'))
#         with smtplib.SMTP("smtp.gmail.com", 587) as server:
#             server.starttls()
#             server.login(os.getenv("MAIL_USERNAME"), os.getenv("MAIL_PASSWORD"))
#             server.sendmail(os.getenv("MAIL_USERNAME"), receiver_email, msg.as_string())
        
#         # رسالة تأكيد النجاح
#         print(f"TRANSMISSION SUCCESSFUL: Email sent to {receiver_email} 📧")
    
#     except smtplib.SMTPAuthenticationError:
#         print("CRITICAL ERROR: Authentication failed. Please check MAIL_USERNAME and MAIL_PASSWORD (App Password) in .env file.")
#     except Exception as e:
#         print(f"CRITICAL TRANSMISSION ERROR: {str(e)}")

def send_notification_email(receiver_email: str, subject: str, html_body: str):
    try:
        # 1. استخدام النوع 'alternative' المفضل لفلاتر الـ Spam
        msg = MIMEMultipart("alternative")
        msg['Subject'] = subject
        msg['From'] = f"J.A.R.V.I.S. Hub <{os.getenv('MAIL_USERNAME')}>"
        msg['To'] = receiver_email
        
        # 2. إنشاء نسخة نصية خالية من أكواد الـ HTML (Plain Text Fallback)
        text_body = re.sub('<[^<]+>', '', html_body) 
        
        # 3. إرفاق النسختين (النصية أولاً ثم الـ HTML)
        part1 = MIMEText(text_body, 'plain')
        part2 = MIMEText(html_body, 'html')
        
        msg.attach(part1)
        msg.attach(part2)
        
        with smtplib.SMTP("smtp.gmail.com", 587) as server:
            server.starttls()
            server.login(os.getenv("MAIL_USERNAME"), os.getenv("MAIL_PASSWORD"))
            server.sendmail(os.getenv("MAIL_USERNAME"), receiver_email, msg.as_string())
        
        print(f"TRANSMISSION SUCCESSFUL: Email sent to {receiver_email} 📧")
    
    except smtplib.SMTPAuthenticationError:
        print("CRITICAL ERROR: Authentication failed. Please check MAIL_USERNAME and MAIL_PASSWORD (App Password) in .env file.")
    except Exception as e:
        print(f"CRITICAL TRANSMISSION ERROR: {str(e)}")

# ==========================================
# 1. نظام الهوية
# ==========================================
@app.get("/")
def read_root():
    return {"status": "online", "system": "J.A.R.V.I.S. Central Command"}

@app.post("/register", response_model=schemas.UserResponse, status_code=201)
def register(user_data: schemas.UserCreate, background_tasks: BackgroundTasks, db: Session = Depends(get_db)):
    existing = db.query(models.User).filter(models.User.email == user_data.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Subject already registered in the system.")

    hashed_password = pwd_context.hash(user_data.password)
    new_user = models.User(
        id=str(uuid.uuid4()),
        name=user_data.name, email=user_data.email,
        password=hashed_password, department=user_data.department, role=user_data.role,
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    # 📧 أمر إرسال إيميل الترحيب في الخلفية
    html_body = f"""
    <div style="background-color: #0D0D1A; color: #FFFFFF; padding: 20px; font-family: sans-serif; border: 4px solid #AA0505; border-radius: 10px;">
        <h2 style="color: #67C7EB; text-transform: uppercase;">Protocol Enrollment Active</h2>
        <p>Welcome to J.A.R.V.I.S. Hub, <strong>SIR {new_user.name.upper()}</strong>.</p>
        <p>Your neural link has been successfully established. You are now authorized to deploy blueprints.</p>
        <p style="color: #FBCA03; font-size: 12px; margin-top: 20px;">SYSTEM: STARK_SYS_V3.0</p>
    </div>
    """
    background_tasks.add_task(send_notification_email, new_user.email, "J.A.R.V.I.S. Enrollment Success", html_body)

    return new_user

@app.post("/login", response_model=schemas.Token)
def login(user_credentials: schemas.UserLogin, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == user_credentials.email).first()
    if not user or not pwd_context.verify(user_credentials.password, user.password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid Credentials. Access Denied.")

    access_token = jwt.encode(
        {"user_id": user.id, "exp": datetime.utcnow() + timedelta(days=7)},
        SECRET_KEY, algorithm=ALGORITHM
    )
    return { "access_token": access_token, "token_type": "bearer", "user_id": user.id, "name": user.name }

# ==========================================
# 2. الشات (مؤقتاً لحين استخدامه)
# ==========================================
@app.websocket("/ws/chat")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    async_client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
    try:
        chat_session = async_client.aio.chats.create(model="gemini-1.5-flash", config=types.GenerateContentConfig(system_instruction=JARVIS_PROTOCOL))
        while True:
            user_message = await websocket.receive_text()
            response = await chat_session.send_message(user_message)
            await websocket.send_text(response.text)
    except Exception as e:
        try: await websocket.send_text(f"CRITICAL ERROR: {str(e)}. REBOOT SUGGESTED, SIR.")
        except Exception: pass

# ==========================================
# 3. المنشورات (Blueprints)
# ==========================================
@app.post("/posts", response_model=schemas.PostResponse, status_code=201)
def create_post(post_data: schemas.PostCreate, author_id: str, db: Session = Depends(get_db)):
    author = db.query(models.User).filter(models.User.id == author_id).first()
    if not author: raise HTTPException(status_code=404, detail="Author not found.")
    new_post = models.Post(
        id=str(uuid.uuid4()), title=post_data.title, content=post_data.content,
        category=post_data.category, author_id=author_id,
    )
    db.add(new_post)
    db.commit()
    db.refresh(new_post)
    return { **new_post.__dict__, "author_name": author.name }

@app.get("/posts", response_model=list[schemas.PostResponse])
def get_all_posts(db: Session = Depends(get_db)):
    posts = db.query(models.Post).order_by(models.Post.created_at.desc()).all()
    return [{ **p.__dict__, "author_name": p.author.name } for p in posts]

# 🛡️ الإضافة: مسار التعديل الآمن
@app.put("/posts/{post_id}", response_model=schemas.PostResponse)
def update_post(post_id: str, post_data: schemas.PostUpdate, author_id: str, db: Session = Depends(get_db)):
    post = db.query(models.Post).filter(models.Post.id == post_id).first()
    if not post: raise HTTPException(status_code=404, detail="Transmission not found.")
    
    # حماية: التأكد من إن اللي بيعدل هو صاحب البوست
    if post.author_id != author_id:
        raise HTTPException(status_code=403, detail="SECURITY BREACH: Unauthorized edit attempt, Sir.")

    if post_data.title is not None: post.title = post_data.title
    if post_data.content is not None: post.content = post_data.content
    if post_data.category is not None: post.category = post_data.category

    db.commit()
    db.refresh(post)
    return { **post.__dict__, "author_name": post.author.name }

@app.delete("/posts/{post_id}", status_code=204)
def delete_post(post_id: str, author_id: str, db: Session = Depends(get_db)):
    post = db.query(models.Post).filter(models.Post.id == post_id).first()
    if not post: raise HTTPException(status_code=404, detail="Transmission not found.")
    
    # حماية: التأكد من إن اللي بيمسح هو صاحب البوست
    if post.author_id != author_id:
        raise HTTPException(status_code=403, detail="SECURITY BREACH: Unauthorized deletion attempt, Sir.")
    db.delete(post)
    db.commit()

# ==========================================
# 4. التفاعلات (Comments & Likes)
# ==========================================
@app.post("/posts/{post_id}/comments", response_model=schemas.CommentResponse, status_code=201)
def add_comment(post_id: str, comment_data: schemas.CommentCreate, user_id: str, background_tasks: BackgroundTasks, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.id == user_id).first()
    post = db.query(models.Post).filter(models.Post.id == post_id).first()
    
    if not post:
        raise HTTPException(status_code=404, detail="Blueprint not found.")

    new_comment = models.Comment(id=str(uuid.uuid4()), content=comment_data.content, user_id=user_id, post_id=post_id)
    db.add(new_comment)
    db.commit()
    db.refresh(new_comment)
    
    if post.author_id != user_id:
        new_notif = models.Notification(
            id=str(uuid.uuid4()), recipient_id=post.author_id, actor_id=user_id, 
            post_id=post_id, type="comment", content="analyzed your blueprint."
        )
        db.add(new_notif)
        db.commit()
        
        html_body = f"""
        <div style="background-color: #0D0D1A; color: #FFFFFF; padding: 20px; font-family: sans-serif; border: 4px solid #67C7EB; border-radius: 10px;">
            <h2 style="color: #FBCA03; text-transform: uppercase;">Neural Analysis Detected</h2>
            <p>Sir {post.author.name},</p>
            <p><strong>Sir {user.name}</strong> has analyzed your blueprint: <em>"{post.title}"</em>.</p>
            <p style="background-color: #222; padding: 10px; border-left: 4px solid #67C7EB;">"{comment_data.content}"</p>
            <a href="https://stark-hub.com/feed" style="color: #AA0505; font-weight: bold;">Access Terminal</a>
        </div>
        """
        background_tasks.add_task(send_notification_email, post.author.email, "J.A.R.V.I.S. Alert: New Analysis", html_body)

    return { "id": new_comment.id, "content": new_comment.content, "author_name": user.name, "created_at": new_comment.created_at }

@app.post("/posts/{post_id}/like", status_code=200)
def toggle_like(post_id: str, user_id: str, background_tasks: BackgroundTasks, db: Session = Depends(get_db)):
    post = db.query(models.Post).filter(models.Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Transmission not found.")

    existing = db.query(models.Like).filter(models.Like.post_id == post_id, models.Like.user_id == user_id).first()
    if existing:
        db.delete(existing)
        db.commit()
        return {"status": "unliked"}
    
    new_like = models.Like(id=str(uuid.uuid4()), user_id=user_id, post_id=post_id)
    db.add(new_like)
    db.commit()
    
    if post.author_id != user_id:
        user = db.query(models.User).filter(models.User.id == user_id).first()
        
        new_notif = models.Notification(
            id=str(uuid.uuid4()), recipient_id=post.author_id, actor_id=user_id, 
            post_id=post_id, type="like", content="endorsed your blueprint."
        )
        db.add(new_notif)
        db.commit()

        html_body = f"""
        <div style="background-color: #0D0D1A; color: #FFFFFF; padding: 20px; font-family: sans-serif; border: 4px solid #B97D10; border-radius: 10px;">
            <h2 style="color: #AA0505; text-transform: uppercase;">Endorsement Registered</h2>
            <p>Sir {post.author.name},</p>
            <p><strong>Sir {user.name}</strong> has just endorsed your blueprint: <em>"{post.title}"</em>.</p>
            <a href="https://stark-hub.com/feed" style="color: #67C7EB; font-weight: bold;">Access Terminal</a>
        </div>
        """
        background_tasks.add_task(send_notification_email, post.author.email, "J.A.R.V.I.S. Alert: New Endorsement", html_body)

    return {"status": "liked"}

# ==========================================
# 5. ملفات التعريف (Profiles)
# ==========================================
@app.get("/users/search", response_model=list[schemas.UserResponse])
def search_users(q: str, db: Session = Depends(get_db)):
    return db.query(models.User).filter(models.User.name.ilike(f"%{q}%")).all()

@app.put("/users/{user_id}", response_model=schemas.UserResponse)
def update_user_profile(user_id: str, user_data: schemas.UserUpdate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.id == user_id).first()
    if user_data.name: db_user.name = user_data.name
    if user_data.bio: db_user.bio = user_data.bio
    if user_data.role: db_user.role = user_data.role
    db.commit()
    db.refresh(db_user)
    return db_user

@app.get("/users/{user_id}/profile")
def get_user_profile(user_id: str, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user: raise HTTPException(status_code=404, detail="Subject profile inaccessible.")
    user_posts = db.query(models.Post).filter(models.Post.author_id == user_id).order_by(models.Post.created_at.desc()).all()
    return {
        "user": { "id": user.id, "name": user.name, "email": user.email, "role": user.role, "bio": user.bio, "created_at": user.created_at },
        "posts": [ { "id": p.id, "title": p.title, "content": p.content, "category": p.category, "author_id": p.author_id, "created_at": p.created_at, "author_name": user.name } for p in user_posts ]
    }

@app.get("/notifications/{user_id}")
def get_notifications(user_id: str, db: Session = Depends(get_db)):
    notifs = db.query(models.Notification).filter(models.Notification.recipient_id == user_id).order_by(models.Notification.created_at.desc()).limit(20).all()
    unread_count = db.query(models.Notification).filter(models.Notification.recipient_id == user_id, models.Notification.is_read == None).count()
    
    return {
        "notifications": [
            {
                "id": n.id, "type": n.type, "actor_name": n.actor.name, 
                "content": n.content, "is_read": n.is_read, "created_at": n.created_at, "post_id": n.post_id
            } for n in notifs
        ],
        "unread_count": unread_count
    }

# --- تحديث الإشعارات كمقروءة ---
@app.put("/notifications/read-all/{user_id}")
def read_all_notifications(user_id: str, db: Session = Depends(get_db)):
    db.query(models.Notification).filter(models.Notification.recipient_id == user_id).update({models.Notification.is_read: datetime.utcnow()})
    db.commit()
    return {"status": "success"}