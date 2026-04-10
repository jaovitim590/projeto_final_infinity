from app.models.user import User
from app.extensions import db

class UserRepository:

    @staticmethod
    def find_by_email(email: str) -> User | None:
        return User.query.filter_by(email=email).first()
    
    @staticmethod
    def find_by_username(username: str) -> User | None:
        return User.query.filter_by(username=username).first()

    @staticmethod
    def find_by_id(user_id: int) -> User | None:
        return db.session.get(User, user_id)

    @staticmethod
    def save(user: User) -> User:
        db.session.add(user)
        db.session.commit()
        return user
    
    @staticmethod
    def delete(user_id: int) -> bool:
        user = db.session.get(User, user_id)

        if not user:
            return False

        db.session.delete(user)
        db.session.commit()
        return True

    @staticmethod
    def update(user: User) -> User:
        db.session.commit()
        return user