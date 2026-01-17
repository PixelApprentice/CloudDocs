export const API_CONFIG = {
    // Replace with actual API URL from environment variable
    BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',

    // Endpoints
    ENDPOINTS: {
        AUTH: {
            LOGIN: '/auth/login',
            LOGOUT: '/auth/logout',
            ME: '/auth/me',
        },
        DOCUMENTS: {
            LIST: '/documents',
            DETAIL: (id: string) => `/documents/${id}`,
            CREATE: '/documents',
            UPDATE: (id: string) => `/documents/${id}`,
            DELETE: (id: string) => `/documents/${id}`,
            TOGGLE_STAR: (id: string) => `/documents/${id}/star`,
        },
        ACTIVITY: {
            RECENT: '/activity/recent',
            ACTIVE_USERS: '/activity/users',
        }
    }
};
