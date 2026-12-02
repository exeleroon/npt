import type {Request, Response} from 'express';
import {matchedData} from 'express-validator';
import reservationService from '../services/ReservationService.js';
import {IReservationCreateData} from '../types/index.js';

class ReservationController {
    async create(req: Request, res: Response) {
        // matchedData returns only the fields declared in createReservationValidation, already
        // sanitised — anything else the client sent (status, reference, id…) never gets past here.
        // `consent` is validated but not stored, so it is left out on purpose.
        const {consent: _consent, ...data} = matchedData(req, {locations: ['body']});

        const confirmation = await reservationService.create(data as IReservationCreateData);

        res.status(201).json({
            data: confirmation,
            message: 'Reservation created successfully',
            success: true,
        });
    }
}

export default new ReservationController();
