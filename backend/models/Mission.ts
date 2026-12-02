import {db} from '../config.js';
import {DbExecutor, IMission, IMissionCabinRow} from '../types/index.js';

class Mission {
    /**
     * Every mission that has not launched yet, paired with every cabin type and the number
     * of units still free on that mission. One flat row per (mission, cabin).
     *
     * @param excludedStatus reservations in this status do not occupy a cabin
     */
    static async findUpcomingWithCabinAvailability(excludedStatus: string): Promise<IMissionCabinRow[]> {
        const query = `
            SELECT m.id          AS mission_id,
                   m.code        AS mission_code,
                   m.launch_date,
                   m.return_date,
                   c.id          AS cabin_id,
                   c.code        AS cabin_code,
                   c.name        AS cabin_name,
                   c.capacity,
                   GREATEST(c.units_total - COUNT(r.id), 0)::int AS units_left
            FROM missions m
                     CROSS JOIN cabins c
                     LEFT JOIN reservations r
                               ON r.mission_id = m.id AND r.cabin_id = c.id AND r.status <> $1
            WHERE m.launch_date > CURRENT_DATE
            GROUP BY m.id, c.id
            ORDER BY m.launch_date, c.sort_order`;

        const {rows} = await db.query<IMissionCabinRow>(query, [excludedStatus]);
        return rows;
    }

    /**
     * Loads a mission and locks its row until the surrounding transaction ends.
     * Must be called with a transaction client — on the pool the lock is released at once.
     */
    static async findByPkForUpdate(id: number, executor: DbExecutor): Promise<IMission | null> {
        const query = 'SELECT id, code, launch_date, return_date FROM missions WHERE id = $1 FOR UPDATE';

        const {rows} = await executor.query<IMission>(query, [id]);
        return rows.length > 0 ? rows[0] : null;
    }
}

export default Mission;
