import {randomInt} from 'crypto';
import ApiError from '../exceptions/api-error.js';
import Cabin from '../models/Cabin.js';
import Mission from '../models/Mission.js';
import Reservation from '../models/Reservation.js';
import {runInTransaction} from './TransactionService.js';
import {
    REFERENCE_ALPHABET,
    REFERENCE_LENGTH,
    REFERENCE_PREFIX,
    RESERVATION_CONFLICT,
    RESERVATION_STATUS,
} from '../Global_var.js';
import {IReservationConfirmation, IReservationCreateData} from '../types/index.js';

class ReservationService {
    async create(data: IReservationCreateData): Promise<IReservationConfirmation> {
        return runInTransaction(async (client) => {
            // Locking the mission row makes concurrent bookings for the same mission queue up
            // here. Without it two requests could both count "1 cabin left" and both insert —
            // the classic oversell. The lock is held until COMMIT/ROLLBACK.
            const mission = await Mission.findByPkForUpdate(data.mission_id, client);
            if (!mission) {
                throw ApiError.BadRequest('Selected mission does not exist', [
                    {path: 'mission_id', msg: `Mission ${data.mission_id} not found`},
                ]);
            }

            if (mission.launch_date <= this.today()) {
                throw ApiError.Conflict(`Mission ${mission.code} is closed for reservations`, {
                    reason: RESERVATION_CONFLICT.missionClosed,
                });
            }

            const cabin = await Cabin.findByPk(data.cabin_id, client);
            if (!cabin) {
                throw ApiError.BadRequest('Selected cabin does not exist', [
                    {path: 'cabin_id', msg: `Cabin ${data.cabin_id} not found`},
                ]);
            }

            if (data.guests > cabin.capacity) {
                const guestsLabel = cabin.capacity === 1 ? 'guest' : 'guests';
                throw ApiError.BadRequest('Too many guests for the selected cabin', [
                    {path: 'guests', msg: `${cabin.name} accommodates up to ${cabin.capacity} ${guestsLabel}`},
                ]);
            }

            const alreadyReserved = await Reservation.existsByMissionAndEmail(
                mission.id, data.email, RESERVATION_STATUS.cancelled, client
            );
            if (alreadyReserved) {
                throw ApiError.Conflict(`A reservation for mission ${mission.code} already exists for ${data.email}`, {
                    reason: RESERVATION_CONFLICT.duplicateReservation,
                });
            }

            const unitsTaken = await Reservation.countByMissionAndCabin(
                mission.id, cabin.id, RESERVATION_STATUS.cancelled, client
            );
            if (unitsTaken >= cabin.units_total) {
                throw ApiError.Conflict(`${cabin.name} is fully reserved on mission ${mission.code}`, {
                    reason: RESERVATION_CONFLICT.cabinSoldOut,
                });
            }

            const reference = this.generateReference();
            const status = RESERVATION_STATUS.pending;
            const created = await Reservation.create({...data, reference, status}, client);

            return {
                reference,
                status,
                guests: data.guests,
                first_name: data.first_name,
                last_name: data.last_name,
                email: data.email,
                mission: {code: mission.code, launch_date: mission.launch_date, return_date: mission.return_date},
                cabin: {code: cabin.code, name: cabin.name},
                created_at: created.created_at,
            };
        });
    }

    // 31^8 ≈ 8.5 × 10^11 combinations: a collision is not a realistic event, so there is no
    // retry loop. The UNIQUE constraint on `reference` still guarantees one can never be stored.
    private generateReference(): string {
        let code = '';

        for (let i = 0; i < REFERENCE_LENGTH; i++) {
            code += REFERENCE_ALPHABET[randomInt(REFERENCE_ALPHABET.length)];
        }

        return REFERENCE_PREFIX + code;
    }

    // 'YYYY-MM-DD' in UTC — the same shape launch_date arrives in, so plain string comparison works.
    private today(): string {
        return new Date().toISOString().slice(0, 10);
    }
}

export default new ReservationService();
