import {rateLimit} from 'express-rate-limit';
import ApiError from '../exceptions/api-error.js';
import {RESERVATION_RATE_LIMIT} from '../Global_var.js';

// The reservation endpoint is public and writes to the database, so one client must not be
// able to fill the table (or exhaust a mission's cabins) in a loop.
export const reservationRateLimit = rateLimit({
    windowMs: RESERVATION_RATE_LIMIT.windowMs,
    limit: RESERVATION_RATE_LIMIT.maxRequests,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    // Hand the rejection to errorMiddleware so a 429 has the same JSON shape as every other error.
    handler: (_req, _res, next) => {
        next(ApiError.TooManyRequests('Too many reservation attempts, please try again in a few minutes'));
    },
});
