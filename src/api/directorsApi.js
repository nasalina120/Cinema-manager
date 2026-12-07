import { axiosInstance } from './axiosInstance';

const ENDPOINT = '/directors';

export const getDirectors = (config) => axiosInstance.get(ENDPOINT, config);
