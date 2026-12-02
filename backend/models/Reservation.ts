import {db} from '../config.js';
import {DbExecutor, IReservationCreated, IReservationInsertData} from '../types/index.js';

class Reservation {
    static async create(data: IReservationInsertData, executor: DbExecutor = db): Promise<IReservationCreated> {
        const query = `
            INSERT INTO reservations
                (reference, mission_id, cabin_id, guests, first_name, last_name, email, phone, notes, status)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
            RETURNING id, created_at`;

        const values = [
            data.reference,
            data.mission_id,
            data.cabin_id,
            data.guests,
            data.first_name,
            data.last_name,
            data.email,
            data.phone,
            data.notes ?? null,
            data.status,
        ];

        const {rows} = await executor.query<IReservationCreated>(query, values);
        return rows[0];
    }

    /** Number of cabins of one type already taken on a mission. */
    static async countByMissionAndCabin(
        missionId: number,
        cabinId: number,
        excludedStatus: string,
        executor: DbExecutor = db
    ): Promise<number> {
        const query = `
            SELECT COUNT(*)::int AS total
            FROM reservations
            WHERE mission_id = $1 AND cabin_id = $2 AND status <> $3`;

        const {rows} = await executor.query<{total: number}>(query, [missionId, cabinId, excludedStatus]);
        return rows[0].total;
    }

    static async existsByMissionAndEmail(
        missionId: number,
        email: string,
        excludedStatus: string,
        executor: DbExecutor = db
    ): Promise<boolean> {
        const query = `
            SELECT 1
            FROM reservations
            WHERE mission_id = $1 AND email = $2 AND status <> $3
            LIMIT 1`;

        const {rows} = await executor.query(query, [missionId, email, excludedStatus]);
        return rows.length > 0;
    }
}

export default Reservation;
