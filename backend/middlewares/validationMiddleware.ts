import type {NextFunction, Request, Response} from 'express';
import {validationResult} from 'express-validator';
import ApiError from '../exceptions/api-error.js';
import {IFieldError} from '../types/index.js';

// express-validator chains only *collect* errors — something has to reject on them.
// This is the single place that does: it sits in the route right after a validation chain,
// so a controller can never be wired to a chain and then forget to check its result.
export const validationMiddleware = (req: Request, _res: Response, next: NextFunction) => {
    const result = validationResult(req);

    if (result.isEmpty()) {
        return next();
    }

    // onlyFirstError: one message per field is what a form can show; the rest is noise.
    const errors: IFieldError[] = result.array({onlyFirstError: true}).map((error) => ({
        path: error.type === 'field' ? error.path : error.type,
        msg: String(error.msg),
    }));

    next(ApiError.BadRequest('Validation error', errors));
};
