import type {PoolClient} from 'pg';
import {db} from '../config.js';

/**
 * Runs `work` inside one PostgreSQL transaction: COMMIT if it resolves, ROLLBACK if it throws.
 * Every query that belongs to the transaction must go through the `client` passed to `work` —
 * a query sent to the pool runs on another connection, outside the transaction.
 */
export async function runInTransaction<T>(work: (client: PoolClient) => Promise<T>): Promise<T> {
    const client = await db.connect();

    try {
        await client.query('BEGIN');
        const result = await work(client);
        await client.query('COMMIT');

        return result;
    } catch (error) {
        try {
            await client.query('ROLLBACK');
        } catch (rollbackError) {
            // The connection is already broken; log it and let the original error propagate.
            console.error('Transaction rollback failed:', rollbackError);
        }

        throw error;
    } finally {
        client.release();
    }
}
