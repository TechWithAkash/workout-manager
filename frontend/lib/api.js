// API client configuration
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

class ApiClient {
    constructor() {
        this.baseURL = API_URL;
    }

    getToken() {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('token');
        }
        return null;
    }

    setToken(token) {
        if (typeof window !== 'undefined') {
            localStorage.setItem('token', token);
        }
    }

    removeToken() {
        if (typeof window !== 'undefined') {
            localStorage.removeItem('token');
        }
    }

    async request(endpoint, options = {}) {
        const token = this.getToken();
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers,
        };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const config = {
            ...options,
            headers,
        };

        try {
            const response = await fetch(`${this.baseURL}${endpoint}`, config);

            if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                throw new Error(error.detail || `HTTP error! status: ${response.status}`);
            }

            // Handle 204 No Content
            if (response.status === 204) {
                return null;
            }

            return await response.json();
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    }

    // Auth endpoints
    async register(username, password) {
        return this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify({ username, password }),
        });
    }

    async login(username, password) {
        const formData = new URLSearchParams();
        formData.append('username', username);
        formData.append('password', password);

        const response = await this.request('/auth/token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: formData.toString(),
        });

        if (response.access_token) {
            this.setToken(response.access_token);
        }

        return response;
    }

    // Workout endpoints
    async getWorkouts() {
        return this.request('/workouts/');
    }

    async getWorkout(id) {
        return this.request(`/workouts/${id}`);
    }

    async createWorkout(data) {
        return this.request('/workouts/', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    async updateWorkout(id, data) {
        return this.request(`/workouts/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    async deleteWorkout(id) {
        return this.request(`/workouts/${id}`, {
            method: 'DELETE',
        });
    }

    async addRoutineToWorkout(workoutId, routineId) {
        return this.request(`/workouts/${workoutId}/routines/${routineId}`, {
            method: 'POST',
        });
    }

    async removeRoutineFromWorkout(workoutId, routineId) {
        return this.request(`/workouts/${workoutId}/routines/${routineId}`, {
            method: 'DELETE',
        });
    }

    // Routine endpoints
    async getRoutines() {
        return this.request('/routines/');
    }

    async getRoutine(id) {
        return this.request(`/routines/${id}`);
    }

    async createRoutine(data) {
        return this.request('/routines/', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    async updateRoutine(id, data) {
        return this.request(`/routines/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    async deleteRoutine(id) {
        return this.request(`/routines/${id}`, {
            method: 'DELETE',
        });
    }

    async addWorkoutToRoutine(routineId, workoutId) {
        return this.request(`/routines/${routineId}/workouts/${workoutId}`, {
            method: 'POST',
        });
    }

    async removeWorkoutFromRoutine(routineId, workoutId) {
        return this.request(`/routines/${routineId}/workouts/${workoutId}`, {
            method: 'DELETE',
        });
    }
}

export const api = new ApiClient();
