class ApiError(Exception):
    def __init__(self, message: str, status_code: int = 400, code: str = "bad_request", details=None):
        super().__init__(message)
        self.message = message
        self.status_code = status_code
        self.code = code
        self.details = details


class ValidationError(ApiError):
    def __init__(self, message: str, details=None):
        super().__init__(message=message, status_code=400, code="validation_error", details=details)


class UnauthorizedError(ApiError):
    def __init__(self, message: str = "Não autorizado", details=None):
        super().__init__(message=message, status_code=401, code="unauthorized", details=details)


class ForbiddenError(ApiError):
    def __init__(self, message: str = "Acesso negado", details=None):
        super().__init__(message=message, status_code=403, code="forbidden", details=details)


class NotFoundError(ApiError):
    def __init__(self, message: str = "Recurso não encontrado", details=None):
        super().__init__(message=message, status_code=404, code="not_found", details=details)


class ConflictError(ApiError):
    def __init__(self, message: str, details=None):
        super().__init__(message=message, status_code=409, code="conflict", details=details)
