import {readdir, readFile} from "node:fs/promises";
import path from "node:path";
import {db} from "../../config.js";

/**
 * Runs every SQL file from `_system/db/migrations/` against the configured database,
 * in path order (date folder, then file number).
 *
 * There is no "applied migrations" table on purpose: every migration is written to be
 * idempotent (IF NOT EXISTS / ON CONFLICT DO NOTHING), so running the whole set again is
 * a no-op. That keeps deploys to one command and needs no psql on the machine.
 *
 *     npm run migrate
 */
class MigrationRunner {
    // Resolved from the working directory, not from this file: the compiled copy lives in
    // dist/, while the .sql files are not compiled and stay where they are.
    private static readonly MIGRATIONS_DIR = path.resolve(process.cwd(), '_system/db/migrations');

    static async run(): Promise<void> {
        const files = await this.listSqlFiles();

        if (files.length === 0) {
            throw new Error(`No .sql files found in ${this.MIGRATIONS_DIR}. Run this from the backend folder.`);
        }

        for (const file of files) {
            const sql = await readFile(path.join(this.MIGRATIONS_DIR, file), 'utf8');

            try {
                await db.query(sql);
            } catch (error) {
                const reason = error instanceof Error ? error.message : String(error);
                throw new Error(`Migration ${file} failed: ${reason}`);
            }

            console.log(`applied  ${file}`);
        }
    }

    private static async listSqlFiles(): Promise<string[]> {
        const entries = await readdir(this.MIGRATIONS_DIR, {recursive: true});

        return entries
            .filter((entry) => entry.endsWith('.sql'))
            .map((entry) => entry.replaceAll('\\', '/'))
            .sort();
    }
}

try {
    await MigrationRunner.run();
    console.log('Migrations complete.');
} catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
} finally {
    await db.end();
}
