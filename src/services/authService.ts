export interface User {
    id: string;
    name: string;
    email: string;
    avatar: string;
}

// Simulating a logged-in user
const MOCK_USER: User = {
    id: 'user-1',
    name: 'User Name', // Matches header avatar name
    email: 'user@example.com',
    avatar: 'https://ui-avatars.com/api/?name=User+Name&background=0D8ABC&color=fff'
};

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const authService = {
    getCurrentUser: async (): Promise<User | null> => {
        await delay(200);
        return MOCK_USER;
    },

    login: async (): Promise<User> => {
        await delay(500);
        return MOCK_USER;
    },

    logout: async (): Promise<void> => {
        await delay(500);
    }
};
