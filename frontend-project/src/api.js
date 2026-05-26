import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api',
    withCredentials: true // Crucial for session-based cookie transmission!
});

export default API;
