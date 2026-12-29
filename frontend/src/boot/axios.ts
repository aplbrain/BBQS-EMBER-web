import axios from 'axios';
import { defineBoot } from '#q-app';

const baseUrl = import.meta.env.VITE_API_BASE_URL;
const api = axios.create({ baseURL: baseUrl });

export default defineBoot(() => {});

export { api };
