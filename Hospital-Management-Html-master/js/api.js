// Hospital Management System - API Integration
// Replace localStorage-based operations with API calls

const API_BASE_URL = 'http://localhost:5000/api';

class HospitalAPI {
    constructor() {
        this.token = localStorage.getItem('token');
        console.log('HospitalAPI constructor - token from localStorage:', this.token);
    }

    // Generic API request method
    async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };

        // Add authorization header if token exists
        if (this.token && !config.headers.Authorization) {
            config.headers.Authorization = `Bearer ${this.token}`;
        }

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'API request failed');
            }

            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    // Authentication methods
    async register(userData) {
        const data = await this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify(userData)
        });

        if (data.success) {
            console.log('Registration successful, setting token:', data.token);
            this.token = data.token;
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            console.log('Token set in localStorage:', localStorage.getItem('token'));
        }

        return data;
    }

    async login(credentials) {
        const data = await this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials)
        });

        if (data.success) {
            this.token = data.token;
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
        }

        return data;
    }

    async getCurrentUser() {
        return await this.request('/auth/me');
    }

    async updateProfile(userData) {
        return await this.request('/auth/profile', {
            method: 'PUT',
            body: JSON.stringify(userData)
        });
    }

    // Appointment methods
    async bookAppointment(appointmentData) {
        return await this.request('/appointments/book', {
            method: 'POST',
            body: JSON.stringify(appointmentData)
        });
    }

    async getAppointments(page = 1, limit = 10) {
        return await this.request(`/appointments?page=${page}&limit=${limit}`);
    }

    async getAppointment(id) {
        return await this.request(`/appointments/${id}`);
    }

    async cancelAppointment(id) {
        return await this.request(`/appointments/${id}/cancel`, {
            method: 'PUT'
        });
    }

    // Doctor methods
    async getDoctors(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        return await this.request(`/doctors?${queryString}`);
    }

    async getDoctor(id) {
        return await this.request(`/doctors/${id}`);
    }

    async getDoctorSpecializations() {
        return await this.request('/doctors/specializations/list');
    }

    // Admin/Notification methods
    async sendBulkSMS(message, userType = 'all') {
        return await this.request('/notifications/bulk-sms', {
            method: 'POST',
            body: JSON.stringify({ message, userType })
        });
    }

    async getUserCount() {
        return await this.request('/notifications/user-count');
    }

    // Utility methods
    logout() {
        this.token = null;
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }

    isAuthenticated() {
        const result = this.token && this.token.trim() !== '';
        console.log('isAuthenticated check - token:', this.token, 'result:', result);
        return result;
    }

    getUser() {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    }
}

// Global API instance
const hospitalAPI = new HospitalAPI();

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = HospitalAPI;
}