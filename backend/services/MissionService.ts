import Mission from '../models/Mission.js';
import {RESERVATION_STATUS} from '../Global_var.js';
import {IMissionWithCabins} from '../types/index.js';

class MissionService {
    /** Upcoming missions, each with its cabin types and how many units are still free. */
    async getUpcoming(): Promise<IMissionWithCabins[]> {
        const rows = await Mission.findUpcomingWithCabinAvailability(RESERVATION_STATUS.cancelled);

        // The query returns one row per (mission, cabin). A Map keeps insertion order, so the
        // missions stay sorted by launch date exactly as the query returned them.
        const missionsById = new Map<number, IMissionWithCabins>();

        for (const row of rows) {
            let mission = missionsById.get(row.mission_id);

            if (!mission) {
                mission = {
                    id: row.mission_id,
                    code: row.mission_code,
                    launch_date: row.launch_date,
                    return_date: row.return_date,
                    cabins: [],
                };
                missionsById.set(row.mission_id, mission);
            }

            mission.cabins.push({
                id: row.cabin_id,
                code: row.cabin_code,
                name: row.cabin_name,
                capacity: row.capacity,
                units_left: row.units_left,
            });
        }

        return [...missionsById.values()];
    }
}

export default new MissionService();
