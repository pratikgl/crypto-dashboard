from typing import Dict, Optional
from pydantic import BaseModel, EmailStr
from passlib.context import CryptContext


pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class User(BaseModel):
    id: str
    email: EmailStr
    full_name: str


class UserInDB(User):
    hashed_password: str


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)


def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)


# In-memory fake users DB
_users_by_email: Dict[str, UserInDB] = {}


def _seed_users() -> None:
    if _users_by_email:
        return
    # Default test user
    default_user = UserInDB(
        id="1",
        email="demo@example.com",
        full_name="Demo User",
        hashed_password=get_password_hash("password123"),
    )
    _users_by_email[default_user.email] = default_user


_seed_users()


def get_user_by_email(email: str) -> Optional[UserInDB]:
    return _users_by_email.get(email)


