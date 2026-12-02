import {Router} from 'express';
import {body} from 'express-validator';
import ApiError from '../exceptions/api-error.js';
import healthController from '../controllers/HealthController.js';
import missionController from '../controllers/MissionController.js';
import reservationController from '../controllers/ReservationController.js';
import {reservationRateLimit} from '../middlewares/rateLimitMiddleware.js';
import {validationMiddleware} from '../middlewares/validationMiddleware.js';
import {FIELD_LIMITS, MAX_GUESTS_PER_RESERVATION, PHONE_REGEX} from '../Global_var.js';

const router = Router();

// Guests type phones as "+1 (415) 555-01-32"; the pattern is checked on the bare "+14155550132".
const stripPhoneSeparators = (value: unknown) => String(value).replace(/[\s().-]/g, '');

const personNameValidation = (field: string, label: string) =>
    body(field)
        .isString().withMessage(`${label} is required`).bail()
        .trim()
        .notEmpty().withMessage(`${label} is required`).bail()
        .isLength({max: FIELD_LIMITS.name}).withMessage(`${label} must be at most ${FIELD_LIMITS.name} characters`);

// Shape of each field only. Rules that need data (does the mission exist, is the cabin still
// free, does the cabin fit that many guests) live in ReservationService.
const createReservationValidation = [
    body('mission_id')
        .isInt({min: 1}).withMessage('Mission is required')
        .toInt(),
    body('cabin_id')
        .isInt({min: 1}).withMessage('Cabin is required')
        .toInt(),
    body('guests')
        .isInt({min: 1, max: MAX_GUESTS_PER_RESERVATION})
        .withMessage(`Guests must be a number between 1 and ${MAX_GUESTS_PER_RESERVATION}`)
        .toInt(),
    personNameValidation('first_name', 'First name'),
    personNameValidation('last_name', 'Last name'),
    body('email')
        .isString().withMessage('Email is required').bail()
        .trim()
        .isLength({max: FIELD_LIMITS.email}).withMessage(`Email must be at most ${FIELD_LIMITS.email} characters`).bail()
        .isEmail().withMessage('Please enter a valid email')
        // Lower-cased so "Ada@x.com" and "ada@x.com" count as the same guest in the duplicate check.
        .toLowerCase(),
    body('phone')
        .isString().withMessage('Phone is required').bail()
        .customSanitizer(stripPhoneSeparators)
        .matches(PHONE_REGEX).withMessage('Phone must be in international format, e.g. +14155550132'),
    body('notes')
        .optional({values: 'falsy'})
        .isString().withMessage('Notes must be text').bail()
        .trim()
        .isLength({max: FIELD_LIMITS.notes}).withMessage(`Notes must be at most ${FIELD_LIMITS.notes} characters`),
    body('consent')
        .custom((value) => value === true).withMessage('Please accept the reservation terms'),
];

router.get('/health', healthController.check);

router.get('/missions', missionController.getUpcoming);

router.post(
    '/reservations',
    reservationRateLimit,
    ...createReservationValidation,
    validationMiddleware,
    reservationController.create
);

// Anything that matched no route above — answer in the API's JSON shape instead of Express's HTML page.
router.use((req) => {
    throw ApiError.NotFound(`Route ${req.method} ${req.originalUrl} not found`);
});

export default router;
