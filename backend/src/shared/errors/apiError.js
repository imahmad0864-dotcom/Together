class ApiError extends Error {
    constructor(statusCode, message, details) {
        super(message)
        this.name = this.constructor.name
        this.statusCode = statusCode
        this.details = details
    }
}

class ValidationError extends ApiError {
    constructor(message = 'Validation failed.', details) {
        super(400, message, details)
    }
}

class AuthenticationError extends ApiError {
    constructor(message = 'Authentication required.') {
        super(401, message)
    }
}

class AuthorizationError extends ApiError {
    constructor(message = 'Access denied.') {
        super(403, message)
    }
}

class NotFoundError extends ApiError {
    constructor(message = 'Resource not found.') {
        super(404, message)
    }
}

class ConflictError extends ApiError {
    constructor(message = 'Resource already exists.') {
        super(409, message)
    }
}

module.exports = {
    ApiError,
    ValidationError,
    AuthenticationError,
    AuthorizationError,
    NotFoundError,
    ConflictError,
}
