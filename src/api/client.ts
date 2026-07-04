import axios from 'axios';
import Constants from 'expo-constants';

const BASE_URL = Constants.expoConfig?.extra?.apiUrl;

const apiAxios = axios.create({
    baseURL: BASE_URL,
    headers: { 'Content-Type': 'application/json' },
});

async function request<T>(endpoint: string, method: string, body?: unknown): Promise<T> {
    const response = await apiAxios.request<T>({
        url: endpoint,
        method,
        data: body,
    });
    return response.data;
}

export const apiClient = {
    get: <T>(endpoint: string) => request<T>(endpoint, 'GET'),
    post: <T>(endpoint: string, body: unknown) => request<T>(endpoint, 'POST', body),
};
