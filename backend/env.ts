// Boot-time environment check. Imported first in index.ts — before config.ts opens the
// PostgreSQL pool — so a missing or malformed variable stops the process immediately with a
// message naming it, instead of surfacing later as a connection error or a CORS mystery.
//
// The two error classes live here rather than in exceptions/ next to ApiError because these
// are startup failures: the process exits before Express is listening, so they never reach
// errorMiddleware and carry no HTTP status.
import dotenv from 'dotenv';

dotenv.config();

const HINT = 'Copy .env-example to .env and fill it in.';

export class MissingEnvError extends Error {
    variables: string[];

    constructor(variables: string[]) {
        const label = variables.length === 1 ? 'variable' : 'variables';
        super(`Missing required environment ${label}: ${variables.join(', ')}. ${HINT}`);

        this.name = 'MissingEnvError';
        this.variables = variables;
    }
}

export class InvalidEnvError extends Error {
    variable: string;

    constructor(variable: string, value: string, expected: string) {
        super(`Invalid environment variable ${variable}: expected ${expected}, got "${value}".`);

        this.name = 'InvalidEnvError';
        this.variable = variable;
    }
}

interface IEnvNumberOptions {
    fallback: number;
    min?: number;
    max?: number;
}

const isBlank = (value: string | undefined): boolean => value === undefined || value.trim() === '';

// Checks several variables at once and reports *all* the missing ones in one error, so a
// fresh checkout isn't fixed one failed start at a time.
function requireEnvs(names: string[]): void {
    const missing = names.filter((name) => isBlank(process.env[name]));

    if (missing.length > 0) {
        throw new MissingEnvError(missing);
    }
}

// Parses an integer variable, throwing InvalidEnvError instead of letting a typo through as NaN.
function envInteger(name: string, {fallback, min, max}: IEnvNumberOptions): number {
    const raw = process.env[name];
    if (raw === undefined || isBlank(raw)) return fallback;

    // Number() rather than parseInt(): parseInt('5000abc') is 5000, which would silently
    // accept a malformed value instead of reporting it.
    const parsed = Number(raw);

    if (!Number.isInteger(parsed)) throw new InvalidEnvError(name, raw, 'an integer');
    if (min !== undefined && parsed < min) throw new InvalidEnvError(name, raw, `an integer >= ${min}`);
    if (max !== undefined && parsed > max) throw new InvalidEnvError(name, raw, `an integer <= ${max}`);

    return parsed;
}

// Splits a comma-separated variable, trimming each entry and dropping empty ones.
function envList(name: string): string[] {
    return (process.env[name] ?? '')
        .split(',')
        .map((part) => part.trim())
        .filter(Boolean);
}

// This list mirrors the [required] entries in .env-example — keep the two in sync.
requireEnvs(['DATABASE_URL', 'CLIENT_URL']);

export const env = {
    databaseUrl: process.env.DATABASE_URL as string,

    // Hosting platforms inject PORT themselves; the fallback is for local development only.
    port: envInteger('PORT', {fallback: 5000, min: 1, max: 65535}),

    // CORS compares origins as exact strings and a browser never sends a trailing slash,
    // so "https://site.com/" in .env would silently block every request.
    clientUrls: envList('CLIENT_URL').map((url) => url.replace(/\/+$/, '')),

    // Number of reverse proxies in front of the app. Behind a platform load balancer it must
    // be >= 1, otherwise every visitor shares the proxy's IP and one rate-limit bucket.
    trustProxy: envInteger('TRUST_PROXY', {fallback: 0, min: 0, max: 10}),
};
