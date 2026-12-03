import pg from 'pg';
import {env} from './env.js';

// node-postgres turns a DATE column into a JS Date at local midnight. Serialised to JSON it
// becomes a UTC timestamp, so in any timezone east of Greenwich a launch on 2031-03-14 reaches
// the client as "2031-03-13T22:00:00Z". A calendar date has no timezone — keep it a string.
pg.types.setTypeParser(pg.types.builtins.DATE, (value: string) => value);

export const db = new pg.Pool({
    host: env.db.host,
    port: env.db.port,
    database: env.db.name,
    user: env.db.user,
    password: env.db.password,
    ssl: env.db.ssl,
    max: 10,
    idleTimeoutMillis: 30_000,
    // Serverless Postgres may need a few seconds to wake up — fail the request, don't hang it.
    connectionTimeoutMillis: 10_000,
});

// An idle client can be dropped by the server (restart, hosted DB going to sleep). Without a
// listener that 'error' event is unhandled and takes the whole process down.
db.on('error', (error) => {
    console.error('Idle PostgreSQL client error:', error.message);
});
