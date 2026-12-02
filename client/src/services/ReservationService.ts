import $api from "../api/$api";
import {IApiResponse, IReservationConfirmation, IReservationPayload} from "../types";

export default class ReservationService {
    static async createReservation(payload: IReservationPayload): Promise<IReservationConfirmation> {
        const response = await $api.post<IApiResponse<IReservationConfirmation>>('/reservations', payload);

        return response.data.data;
    }
}
