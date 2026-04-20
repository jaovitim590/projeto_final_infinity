from app.models.user import User
from app.repositories.userRepository import UserRepository
from app.extensions import bcrypt
from app.errors import ConflictError, NotFoundError, UnauthorizedError

class UserService:

    @staticmethod
    def get_by_id(user_id: int):
        user = UserRepository.find_by_id(user_id)
        if not user:
            raise NotFoundError("Usuário não encontrado")
        return user

    @staticmethod
    def register(username, email, password):
        username = username.strip()
        email = email.lower().strip()
        if UserRepository.find_by_email(email):
            raise ConflictError("Email já existe")

        if UserRepository.find_by_username(username):
            raise ConflictError("Username já existe")

        user = User(username=username, email=email)
        user.set_password(password, bcrypt)

        return UserRepository.save(user)

    @staticmethod
    def login(email, password):
        user = UserRepository.find_by_email(email)

        if not user or not user.check_password(password, bcrypt):
            raise UnauthorizedError("Credenciais inválidas")

        return user
