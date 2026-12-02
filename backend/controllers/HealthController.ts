import type {Request, Response} from 'express';

class HealthController {
    // Deliberately does not touch the database: the landing page calls this once to wake a
    // sleeping instance before the guest reaches the reservation form.
    check(_req: Request, res: Response) {
        res.json({data: {status: 'ok', uptime: Math.round(process.uptime())}, success: true});
    }
}

export default new HealthController();
