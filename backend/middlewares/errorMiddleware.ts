import type {NextFunction, Request, Response} from 'express';
import ApiError from '../exceptions/api-error.js';

interface IHttpError {
    status: number;
    message: string;
}

// PostgreSQL SQLSTATE codes: https://www.postgresql.org/docs/current/errcodes-appendix.html
// Service-level checks answer these cases first with a precise message; this mapping is the
// safety net for whatever reaches the database anyway (a race, a rule the service missed).
const DB_ERRORS: Record<string, IHttpError> = {
    '23505': {status: 409, message: 'A record with the same data already exists'},
    '23503': {status: 400, message: 'A related record was not found'},
    '23514': {status: 400, message: 'One of the values is out of the allowed range'},
    '23502': {status: 400, message: 'A required value is missing'},
    '22001': {status: 400, message: 'One of the values is too long'},
    '22P02': {status: 400, message: 'One of the values has an invalid format'},
};

// Errors thrown by express.json() before any route runs.
const BODY_PARSER_ERRORS: Record<string, IHttpError> = {
    'entity.parse.failed': {status: 400, message: 'Request body is not valid JSON'},
    'entity.too.large': {status: 413, message: 'Request body is too large'},
};

const hasStringProp = <K extends string>(value: unknown, key: K): value is Record<K, string> =>
    typeof value === 'object' && value !== null && typeof (value as Record<string, unknown>)[key] === 'string';

const resolveKnownError = (err: unknown): IHttpError | null => {
    if (hasStringProp(err, 'type') && BODY_PARSER_ERRORS[err.type]) {
        return BODY_PARSER_ERRORS[err.type];
    }

    if (hasStringProp(err, 'code') && DB_ERRORS[err.code]) {
        return DB_ERRORS[err.code];
    }

    return null;
};

// Express recognises an error handler by its four arguments — `_next` has to stay in the signature.
export const errorMiddleware = (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (err instanceof ApiError) {
        return res.status(err.status).json({
            message: err.message,
            errors: err.errors,
            error_data: err.data,
            success: false,
        });
    }

    // Everything below is unexpected by definition — log it in full, answer without internals.
    console.error(err);

    const knownError = resolveKnownError(err);
    if (knownError) {
        return res.status(knownError.status).json({message: knownError.message, errors: [], error_data: {}, success: false});
    }

    return res.status(500).json({message: 'Server error, please try again later', errors: [], error_data: {}, success: false});
};
