import axios from 'axios';
import { Platform } from 'react-native';

// Use localhost for the backend API
export const HOST = Platform.OS === 'web'
    ? 'localhost'
    : '192.168.0.105'; // IP address for mobile devices

export const BASE_URL = `http://${HOST}:5000/api`;
export const API_URL = `${BASE_URL}/medecins`;

export const getMedecins = () => axios.get(API_URL);
export const createMedecin = (data) => axios.post(API_URL, data);
export const updateMedecin = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteMedecin = (id) => axios.delete(`${API_URL}/${id}`);
