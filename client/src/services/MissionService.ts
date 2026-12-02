import $api from "../api/$api";
import {IApiResponse, IMission} from "../types";

export default class MissionService {
    /** Upcoming missions with the cabins still available on each. */
    static async fetchUpcoming(signal?: AbortSignal): Promise<IMission[]> {
        const response = await $api.get<IApiResponse<IMission[]>>('/missions', {signal});

        return response.data.data;
    }
}
