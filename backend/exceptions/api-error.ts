import {IFieldError} from '../types/index.js';

class ApiError extends Error {
    status: number;
    errors: IFieldError[];
    data: Record<string, unknown>;

    constructor(status: number, message: string, errors: IFieldError[] = [], data: Record<string, unknown> = {}) {
        super(message);

        this.name = 'ApiError';
        this.status = status;
        this.errors = errors;
        this.data = data;
    }

    static BadRequest(message: string, errors: IFieldError[] = []) {
        return new ApiError(400, message, errors);
    }

    static NotFound(message = 'Resource not found') {
        return new ApiError(404, message);
    }

    static Conflict(message: string, data: Record<string, unknown> = {}) {
        return new ApiError(409, message, [], data);
    }

    static TooManyRequests(message = 'Too many requests, please try again later') {
        return new ApiError(429, message);
    }
}

export default ApiError;
