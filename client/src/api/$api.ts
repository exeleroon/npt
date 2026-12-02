import axios from 'axios';
import {ApiRequestError} from "./ApiRequestError.ts";
import {API_TIMEOUT_MS} from "../components/Global_var.ts";

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const $api = axios.create({
    baseURL: API_URL,
    timeout: API_TIMEOUT_MS,
    headers: {
        'Content-Type': 'application/json',
    }
});

// Centralized error handling: every failed request is rejected with an ApiRequestError.
// There is no global toast here on purpose — each screen shows the error where it belongs
// (under a field, inside the step), so the interceptor only normalises.
$api.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject(ApiRequestError.from(error))
);

export default $api;
