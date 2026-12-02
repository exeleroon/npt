import type {Request, Response} from 'express';
import missionService from '../services/MissionService.js';

// No try/catch + next(error) in controllers: Express 5 forwards a rejected promise from an
// async handler to errorMiddleware on its own.
class MissionController {
    async getUpcoming(_req: Request, res: Response) {
        const missions = await missionService.getUpcoming();

        res.json({data: missions, success: true});
    }
}

export default new MissionController();
