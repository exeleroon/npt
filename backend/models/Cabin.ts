import {db} from '../config.js';
import {DbExecutor, ICabin} from '../types/index.js';

class Cabin {
    static async findByPk(id: number, executor: DbExecutor = db): Promise<ICabin | null> {
        const query = 'SELECT id, code, name, capacity, units_total FROM cabins WHERE id = $1';

        const {rows} = await executor.query<ICabin>(query, [id]);
        return rows.length > 0 ? rows[0] : null;
    }
}

export default Cabin;
