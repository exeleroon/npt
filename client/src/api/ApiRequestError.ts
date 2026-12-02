import {isAxiosError} from "axios";
import {IApiErrorBody, ReservationConflictReason} from "../types";

const NETWORK_MESSAGE = 'We could not reach the server. Check your connection and try again.';
const TIMEOUT_MESSAGE = 'The server is taking too long to respond. Please try again.';
const UNKNOWN_MESSAGE = 'Something went wrong. Please try again.';

/**
 * The single error type that leaves the API layer. Whatever went wrong — no network, a
 * timeout, a 400 with field errors, a 409 with a reason — the UI gets the same object and
 * never has to look inside an axios error.
 */
export class ApiRequestError extends Error {
    /** HTTP status, or 0 when no response arrived at all. */
    status: number;
    /** Field name → message, ready to be shown under the inputs. */
    fieldErrors: Record<string, string>;
    /** Machine-readable reason of a 409. */
    reason?: ReservationConflictReason;

    constructor(status: number, message: string, fieldErrors: Record<string, string> = {}, reason?: ReservationConflictReason) {
        super(message);

        this.name = 'ApiRequestError';
        this.status = status;
        this.fieldErrors = fieldErrors;
        this.reason = reason;
    }

    get isNetworkError(): boolean {
        return this.status === 0;
    }

    static from(error: unknown): ApiRequestError {
        if (error instanceof ApiRequestError) return error;

        if (!isAxiosError<Partial<IApiErrorBody>>(error)) {
            return new ApiRequestError(0, UNKNOWN_MESSAGE);
        }

        if (!error.response) {
            const isTimeout = error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT';
            return new ApiRequestError(0, isTimeout ? TIMEOUT_MESSAGE : NETWORK_MESSAGE);
        }

        // The body is untrusted: a proxy or a crashed instance can answer with HTML.
        const body = typeof error.response.data === 'object' && error.response.data !== null ? error.response.data : {};

        const fieldErrors: Record<string, string> = {};
        if (Array.isArray(body.errors)) {
            for (const fieldError of body.errors) {
                if (fieldError?.path && fieldError?.msg) {
                    fieldErrors[fieldError.path] = fieldError.msg;
                }
            }
        }

        return new ApiRequestError(
            error.response.status,
            typeof body.message === 'string' ? body.message : UNKNOWN_MESSAGE,
            fieldErrors,
            body.error_data?.reason
        );
    }
}
