
// Using Math.random for simplicity as I don't want to install new packages unless necessary/requested.

export interface Document {
    id: string;
    title: string;
    version: number;
    updatedAt: string;
    updatedAtDate: Date; // Helper for sorting
    status: 'published' | 'draft' | 'archived';
    isStarred: boolean;
    author: { name: string; avatar: string; };
    collaborators?: { name: string; avatar: string; }[];
    type: 'doc' | 'sheet' | 'slide'; // Adding type for filtering
    tags: string[];
}

// MOCK DATA - Replace with database calls
// See src/config/api.ts for endpoint definitions
// import { API_CONFIG } from '../config/api';

const MOCK_DOCUMENTS: Document[] = [
    {
        id: '1',
        title: 'Q4 Strategy Document',
        version: 12,
        updatedAt: '2 hours ago',
        updatedAtDate: new Date(Date.now() - 2 * 60 * 60 * 1000),
        status: 'published',
        isStarred: true,
        author: { name: 'John Doe', avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=0D8ABC&color=fff' },
        collaborators: [
            { name: 'Sarah Wilson', avatar: 'https://ui-avatars.com/api/?name=Sarah+Wilson&background=E11D48&color=fff' },
            { name: 'Mike Chen', avatar: 'https://ui-avatars.com/api/?name=Mike+Chen&background=4F46E5&color=fff' }
        ],
        type: 'doc',
        tags: ['strategy', 'q4']
    },
    {
        id: '2',
        title: 'Product Roadmap 2024',
        version: 8,
        updatedAt: '5 hours ago',
        updatedAtDate: new Date(Date.now() - 5 * 60 * 60 * 1000),
        status: 'draft',
        isStarred: false,
        author: { name: 'Sarah Wilson', avatar: 'https://ui-avatars.com/api/?name=Sarah+Wilson&background=E11D48&color=fff' },
        collaborators: [
            { name: 'John Doe', avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=0D8ABC&color=fff' }
        ],
        type: 'sheet',
        tags: ['product', 'roadmap']
    },
    {
        id: '3',
        title: 'Engineering Specs',
        version: 23,
        updatedAt: 'Yesterday',
        updatedAtDate: new Date(Date.now() - 24 * 60 * 60 * 1000),
        status: 'published',
        isStarred: false,
        author: { name: 'Mike Chen', avatar: 'https://ui-avatars.com/api/?name=Mike+Chen&background=4F46E5&color=fff' },
        collaborators: [
            { name: 'Lisa Park', avatar: 'https://ui-avatars.com/api/?name=Lisa+Park&background=D97706&color=fff' },
            { name: 'Tom Lee', avatar: 'https://ui-avatars.com/api/?name=Tom+Lee&background=059669&color=fff' }
        ],
        type: 'doc',
        tags: ['engineering', 'specs']
    },
    {
        id: '4',
        title: 'Marketing Campaign Brief',
        version: 5,
        updatedAt: '2 days ago',
        updatedAtDate: new Date(Date.now() - 48 * 60 * 60 * 1000),
        status: 'draft',
        isStarred: false,
        author: { name: 'Lisa Park', avatar: 'https://ui-avatars.com/api/?name=Lisa+Park&background=D97706&color=fff' },
        type: 'slide',
        tags: ['marketing', 'brief']
    },
    {
        id: '5',
        title: 'Team Onboarding Guide',
        version: 15,
        updatedAt: '3 days ago',
        updatedAtDate: new Date(Date.now() - 72 * 60 * 60 * 1000),
        status: 'published',
        isStarred: true,
        author: { name: 'John Doe', avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=0D8ABC&color=fff' },
        collaborators: [
            { name: 'Sarah Wilson', avatar: 'https://ui-avatars.com/api/?name=Sarah+Wilson&background=E11D48&color=fff' },
            { name: 'Mike Chen', avatar: 'https://ui-avatars.com/api/?name=Mike+Chen&background=4F46E5&color=fff' }
        ],
        type: 'doc',
        tags: ['hr', 'onboarding']
    },
    {
        id: '6',
        title: 'API Documentation',
        version: 42,
        updatedAt: '4 days ago',
        updatedAtDate: new Date(Date.now() - 96 * 60 * 60 * 1000),
        status: 'published',
        isStarred: false,
        author: { name: 'Tom Lee', avatar: 'https://ui-avatars.com/api/?name=Tom+Lee&background=059669&color=fff' },
        type: 'doc',
        tags: ['api', 'tech']
    },
    {
        id: '7',
        title: 'Budget Planning 2024',
        version: 7,
        updatedAt: '1 week ago',
        updatedAtDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        status: 'archived',
        isStarred: false,
        author: { name: 'Finance Team', avatar: 'https://ui-avatars.com/api/?name=Finance+Team&background=7C3AED&color=fff' },
        type: 'sheet',
        tags: ['finance', 'budget']
    },
    {
        id: '8',
        title: 'Design System Guidelines',
        version: 19,
        updatedAt: '1 week ago',
        updatedAtDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        status: 'published',
        isStarred: true,
        author: { name: 'Design Team', avatar: 'https://ui-avatars.com/api/?name=Design+Team&background=DB2777&color=fff' },
        type: 'slide',
        tags: ['design', 'guidelines']
    }
];

// Simulating API latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const documentService = {
    getAll: async (): Promise<Document[]> => {
        await delay(500);
        return [...MOCK_DOCUMENTS];
    },

    getStarred: async (): Promise<Document[]> => {
        await delay(300);
        return MOCK_DOCUMENTS.filter(doc => doc.isStarred);
    },

    getRecent: async (): Promise<Document[]> => {
        await delay(300);
        // Sort by date desc
        return [...MOCK_DOCUMENTS].sort((a, b) => b.updatedAtDate.getTime() - a.updatedAtDate.getTime());
    },

    getTrash: async (): Promise<Document[]> => {
        await delay(300);
        return MOCK_DOCUMENTS.filter(doc => doc.status === 'archived'); // Mocking trash as archived for now, or we can add 'deleted' status
    },

    toggleStar: async (id: string): Promise<Document | null> => {
        await delay(200);
        const doc = MOCK_DOCUMENTS.find(d => d.id === id);
        if (doc) {
            doc.isStarred = !doc.isStarred;
            return { ...doc };
        }
        return null;
    },

    delete: async (id: string): Promise<boolean> => {
        await delay(300);
        const index = MOCK_DOCUMENTS.findIndex(d => d.id === id);
        if (index !== -1) {
            // MOCK_DOCUMENTS.splice(index, 1); // For real delete
            // For now let's just mark as archived/trash if we want to simulate Soft Delete
            MOCK_DOCUMENTS[index].status = 'archived'; // Simulating move to trash
            return true;
        }
        return false;
    },

    getFolders: async (): Promise<{ name: string; href: string; count: number }[]> => {
        await delay(200);
        const tags = ['projects', 'research', 'personal'];
        const folders = tags.map(tag => {
            const count = MOCK_DOCUMENTS.filter(doc => doc.tags && doc.tags.includes(tag) && doc.status !== 'archived').length;
            return {
                name: tag.charAt(0).toUpperCase() + tag.slice(1),
                href: `/folder/${tag}`,
                count
            };
        });
        return folders;
    }
};
