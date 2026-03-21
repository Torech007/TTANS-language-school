from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional, Literal
from datetime import datetime, timezone, timedelta
import bcrypt
import jwt
from bson import ObjectId

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

JWT_SECRET = os.environ.get('JWT_SECRET', 'ttans-secret-key-change-in-production')
JWT_ALGORITHM = 'HS256'

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")
security = HTTPBearer()

# Models
class UserBase(BaseModel):
    email: EmailStr
    name: str
    role: Literal['student', 'teacher']
    language: Literal['ru', 'kz'] = 'ru'

class UserRegister(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class User(UserBase):
    model_config = ConfigDict(extra="ignore")
    id: str
    created_at: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = 'bearer'
    user: User

class CourseBase(BaseModel):
    title: str
    description: str
    language: str
    level: Literal['beginner', 'intermediate', 'advanced']
    price: float
    schedule: str
    zoom_link: Optional[str] = None

class CourseCreate(CourseBase):
    pass

class Course(CourseBase):
    model_config = ConfigDict(extra="ignore")
    id: str
    teacher_id: str
    teacher_name: str
    created_at: str

class EnrollmentCreate(BaseModel):
    course_id: str

class Enrollment(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    student_id: str
    course_id: str
    enrolled_at: str
    status: str = 'active'

class EnrollmentWithCourse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    course: Course
    enrolled_at: str
    status: str

# Auth utilities
def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode('utf-8'), hashed.encode('utf-8'))

def create_access_token(user_id: str, email: str) -> str:
    payload = {
        'sub': user_id,
        'email': email,
        'exp': datetime.now(timezone.utc) + timedelta(days=7)
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> dict:
    try:
        token = credentials.credentials
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        user = await db.users.find_one({'id': payload['sub']}, {'_id': 0, 'password_hash': 0})
        if not user:
            raise HTTPException(status_code=401, detail='User not found')
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail='Token expired')
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail='Invalid token')

# Auth endpoints
@api_router.post('/auth/register', response_model=TokenResponse)
async def register(user_data: UserRegister):
    existing = await db.users.find_one({'email': user_data.email})
    if existing:
        raise HTTPException(status_code=400, detail='Email already registered')
    
    user_id = str(ObjectId())
    user_doc = {
        'id': user_id,
        'email': user_data.email,
        'name': user_data.name,
        'role': user_data.role,
        'language': user_data.language,
        'password_hash': hash_password(user_data.password),
        'created_at': datetime.now(timezone.utc).isoformat()
    }
    
    await db.users.insert_one(user_doc)
    
    token = create_access_token(user_id, user_data.email)
    user_response = User(
        id=user_id,
        email=user_data.email,
        name=user_data.name,
        role=user_data.role,
        language=user_data.language,
        created_at=user_doc['created_at']
    )
    
    return TokenResponse(access_token=token, user=user_response)

@api_router.post('/auth/login', response_model=TokenResponse)
async def login(credentials: UserLogin):
    user = await db.users.find_one({'email': credentials.email})
    if not user or not verify_password(credentials.password, user['password_hash']):
        raise HTTPException(status_code=401, detail='Invalid email or password')
    
    token = create_access_token(user['id'], user['email'])
    user_response = User(
        id=user['id'],
        email=user['email'],
        name=user['name'],
        role=user['role'],
        language=user.get('language', 'ru'),
        created_at=user['created_at']
    )
    
    return TokenResponse(access_token=token, user=user_response)

@api_router.get('/auth/me', response_model=User)
async def get_me(current_user: dict = Depends(get_current_user)):
    return User(**current_user)

# Course endpoints
@api_router.get('/courses', response_model=List[Course])
async def get_courses(
    language: Optional[str] = None,
    level: Optional[str] = None,
    teacher_id: Optional[str] = None
):
    query = {}
    if language:
        query['language'] = language
    if level:
        query['level'] = level
    if teacher_id:
        query['teacher_id'] = teacher_id
    
    courses = await db.courses.find(query, {'_id': 0}).to_list(1000)
    return courses

@api_router.get('/courses/{course_id}', response_model=Course)
async def get_course(course_id: str):
    course = await db.courses.find_one({'id': course_id}, {'_id': 0})
    if not course:
        raise HTTPException(status_code=404, detail='Course not found')
    return course

@api_router.post('/courses', response_model=Course)
async def create_course(
    course_data: CourseCreate,
    current_user: dict = Depends(get_current_user)
):
    if current_user['role'] != 'teacher':
        raise HTTPException(status_code=403, detail='Only teachers can create courses')
    
    course_id = str(ObjectId())
    course_doc = {
        'id': course_id,
        'teacher_id': current_user['id'],
        'teacher_name': current_user['name'],
        **course_data.model_dump(),
        'created_at': datetime.now(timezone.utc).isoformat()
    }
    
    await db.courses.insert_one(course_doc)
    return Course(**course_doc)

@api_router.put('/courses/{course_id}', response_model=Course)
async def update_course(
    course_id: str,
    course_data: CourseCreate,
    current_user: dict = Depends(get_current_user)
):
    if current_user['role'] != 'teacher':
        raise HTTPException(status_code=403, detail='Only teachers can update courses')
    
    course = await db.courses.find_one({'id': course_id})
    if not course:
        raise HTTPException(status_code=404, detail='Course not found')
    
    if course['teacher_id'] != current_user['id']:
        raise HTTPException(status_code=403, detail='You can only update your own courses')
    
    update_data = course_data.model_dump()
    await db.courses.update_one(
        {'id': course_id},
        {'$set': update_data}
    )
    
    updated_course = await db.courses.find_one({'id': course_id}, {'_id': 0})
    return Course(**updated_course)

@api_router.delete('/courses/{course_id}')
async def delete_course(
    course_id: str,
    current_user: dict = Depends(get_current_user)
):
    if current_user['role'] != 'teacher':
        raise HTTPException(status_code=403, detail='Only teachers can delete courses')
    
    course = await db.courses.find_one({'id': course_id})
    if not course:
        raise HTTPException(status_code=404, detail='Course not found')
    
    if course['teacher_id'] != current_user['id']:
        raise HTTPException(status_code=403, detail='You can only delete your own courses')
    
    await db.courses.delete_one({'id': course_id})
    return {'message': 'Course deleted successfully'}

# Enrollment endpoints
@api_router.post('/enrollments', response_model=Enrollment)
async def enroll_in_course(
    enrollment_data: EnrollmentCreate,
    current_user: dict = Depends(get_current_user)
):
    if current_user['role'] != 'student':
        raise HTTPException(status_code=403, detail='Only students can enroll in courses')
    
    course = await db.courses.find_one({'id': enrollment_data.course_id})
    if not course:
        raise HTTPException(status_code=404, detail='Course not found')
    
    existing = await db.enrollments.find_one({
        'student_id': current_user['id'],
        'course_id': enrollment_data.course_id
    })
    if existing:
        raise HTTPException(status_code=400, detail='Already enrolled in this course')
    
    enrollment_id = str(ObjectId())
    enrollment_doc = {
        'id': enrollment_id,
        'student_id': current_user['id'],
        'course_id': enrollment_data.course_id,
        'enrolled_at': datetime.now(timezone.utc).isoformat(),
        'status': 'active'
    }
    
    await db.enrollments.insert_one(enrollment_doc)
    return Enrollment(**enrollment_doc)

@api_router.get('/my-courses')
async def get_my_courses(current_user: dict = Depends(get_current_user)):
    if current_user['role'] == 'student':
        enrollments = await db.enrollments.find(
            {'student_id': current_user['id']},
            {'_id': 0}
        ).to_list(1000)
        
        result = []
        for enrollment in enrollments:
            course = await db.courses.find_one({'id': enrollment['course_id']}, {'_id': 0})
            if course:
                result.append({
                    'id': enrollment['id'],
                    'course': course,
                    'enrolled_at': enrollment['enrolled_at'],
                    'status': enrollment['status']
                })
        return result
    else:
        courses = await db.courses.find(
            {'teacher_id': current_user['id']},
            {'_id': 0}
        ).to_list(1000)
        return courses

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=['*'],
    allow_headers=['*'],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event('shutdown')
async def shutdown_db_client():
    client.close()
