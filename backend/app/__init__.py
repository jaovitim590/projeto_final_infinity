from config import Config
from apiflask import APIFlask
from app.extensions import db,jwt, bcrypt
from flask_cors import CORS
from flask_migrate import Migrate
from app.seed.resourceSeed import seed_resources
from app.seed.usersSeed import seed_users
from config import config 
from app.errors import ApiError
import os


def get_cors_origins():
    origins = os.getenv("CORS_ORIGINS", "http://localhost:5173")
    return [origin.strip() for origin in origins.split(",") if origin.strip()]

def create_app():
    app = APIFlask(__name__)
    env = os.getenv("FLASK_ENV", "default")
    app.config.from_object(config[env])
    app.config["SECURITY_SCHEMES"] = {
    "BearerAuth": {
        "type": "http",
        "scheme": "bearer",
        "bearerFormat": "JWT"
    }
}

    CORS(app, 
     origins=get_cors_origins(),
     supports_credentials=True,
     allow_headers=["Content-Type", "Authorization"],
     methods=["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"]
)

    db.init_app(app)
    jwt.init_app(app)
    bcrypt.init_app(app)
    Migrate(app, db) 

    register_blueprints(app)
    register_error_handlers(app)

    with app.app_context():
        db.create_all()
        seed_users()
        seed_resources()
        
    return app


def register_blueprints(app):
    from app.controllers.userController import bp as userBp
    from app.controllers.resourceController import bp as resourceBp
    from app.controllers.adminController import bp as adminBp
    app.register_blueprint(userBp)
    app.register_blueprint(resourceBp)
    app.register_blueprint(adminBp)


def register_error_handlers(app):
    @app.errorhandler(ApiError)
    def handle_api_error(error):
        payload = {
            "error": {
                "code": error.code,
                "message": error.message,
                "details": error.details,
            }
        }
        return payload, error.status_code

    @app.errorhandler(Exception)
    def handle_unexpected_error(error):
        payload = {
            "error": {
                "code": "internal_error",
                "message": "Erro interno do servidor",
                "details": None,
            }
        }
        return payload, 500
