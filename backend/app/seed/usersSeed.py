from app.extensions import db, bcrypt
from app.models.user import User, UserRole


def seed_users():
    if User.query.first():
        print("Seed de usuários já executado, pulando...")
        return

    users = [
        User(username="clark_kent",    email="clark.kent@wayneind.com",    role=UserRole.EMPLOYED),
        User(username="diana_prince",  email="diana.prince@wayneind.com",  role=UserRole.EMPLOYED),
        User(username="barry_allen",   email="barry.allen@wayneind.com",   role=UserRole.EMPLOYED),
        User(username="victor_stone",  email="victor.stone@wayneind.com",  role=UserRole.EMPLOYED),
        User(username="hal_jordan",    email="hal.jordan@wayneind.com",    role=UserRole.EMPLOYED),

        User(username="alfred_pennyworth", email="alfred@wayneind.com",       role=UserRole.MANAGER),
        User(username="lucius_fox",        email="lucius.fox@wayneind.com",   role=UserRole.MANAGER),
        User(username="kate_kane",         email="kate.kane@wayneind.com",    role=UserRole.MANAGER),

        User(username="bruce_wayne",   email="bruce.wayne@wayneind.com",   role=UserRole.SECURITY_ADMIN),
        User(username="james_gordon",  email="james.gordon@wayneind.com",  role=UserRole.SECURITY_ADMIN),
    ]

    for user in users:
        user.set_password("Wayne@2024", bcrypt)
        db.session.add(user)

    db.session.commit()
    print(f"✓ {len(users)} usuários da Wayne Industries inseridos com sucesso.")
    print("  Senha padrão: Wayne@2024")