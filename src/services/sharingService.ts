export type SharePermission = 'view' | 'comment' | 'edit' | 'owner';
export type ShareAccessLevel = 'restricted' | 'public';

export interface SharedUser {
    userId: string;
    email: string;
    name: string;
    avatar: string;
    permission: SharePermission;
    sharedAt: Date;
    sharedBy: string;
}

export interface ShareSettings {
    documentId: string;
    accessLevel: ShareAccessLevel;
    allowComments: boolean;
    allowDownload: boolean;
    expiresAt?: Date;
    password?: string;
}

export interface ShareInvitation {
    email: string;
    permission: SharePermission;
    message?: string;
    notifyUser: boolean;
}

export interface ShareLink {
    documentId: string;
    linkId: string;
    url: string;
    accessLevel: ShareAccessLevel;
    permission: SharePermission;
    expiresAt?: Date;
    createdAt: Date;
    createdBy: string;
}

// Mock data - In production, this will come from DynamoDB
const MOCK_SHARED_USERS: Record<string, SharedUser[]> = {
    '1': [
        {
            userId: 'u1',
            email: 'owner@example.com',
            name: 'You',
            avatar: 'https://ui-avatars.com/api/?name=You&background=0D8ABC&color=fff',
            permission: 'owner',
            sharedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
            sharedBy: 'u1'
        },
        {
            userId: 'u2',
            email: 'sarah@example.com',
            name: 'Sarah Wilson',
            avatar: 'https://ui-avatars.com/api/?name=Sarah+Wilson&background=E11D48&color=fff',
            permission: 'edit',
            sharedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
            sharedBy: 'u1'
        },
        {
            userId: 'u3',
            email: 'mike@example.com',
            name: 'Mike Chen',
            avatar: 'https://ui-avatars.com/api/?name=Mike+Chen&background=4F46E5&color=fff',
            permission: 'comment',
            sharedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
            sharedBy: 'u1'
        }
    ]
};

const MOCK_SHARE_SETTINGS: Record<string, ShareSettings> = {
    '1': {
        documentId: '1',
        accessLevel: 'restricted',
        allowComments: true,
        allowDownload: true
    }
};

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const sharingService = {
    // Get all users who have access to a document
    // Backend: Query DynamoDB ShareTable with documentId as PK
    getSharedUsers: async (documentId: string): Promise<SharedUser[]> => {
        await delay(300);
        return MOCK_SHARED_USERS[documentId] || [];
    },

    // Get share settings for a document
    // Backend: Get item from DynamoDB ShareSettings table
    getShareSettings: async (documentId: string): Promise<ShareSettings> => {
        await delay(200);
        return MOCK_SHARE_SETTINGS[documentId] || {
            documentId,
            accessLevel: 'restricted',
            allowComments: true,
            allowDownload: true
        };
    },

    // Update share settings
    // Backend: Update item in DynamoDB ShareSettings table
    updateShareSettings: async (documentId: string, settings: Partial<ShareSettings>): Promise<ShareSettings> => {
        await delay(300);
        const current = MOCK_SHARE_SETTINGS[documentId] || {
            documentId,
            accessLevel: 'restricted',
            allowComments: true,
            allowDownload: true
        };
        const updated = { ...current, ...settings };
        MOCK_SHARE_SETTINGS[documentId] = updated;
        return updated;
    },

    // Share document with a user via email
    // Backend: 
    // 1. Check if user exists in DynamoDB Users table
    // 2. Create share record in DynamoDB ShareTable
    // 3. Send email notification via SES
    // 4. Create activity log entry
    shareWithUser: async (documentId: string, invitation: ShareInvitation): Promise<SharedUser> => {
        await delay(500);

        // Simulate creating a new shared user
        const newUser: SharedUser = {
            userId: `u${Date.now()}`,
            email: invitation.email,
            name: invitation.email.split('@')[0],
            avatar: `https://ui-avatars.com/api/?name=${invitation.email.split('@')[0]}&background=random`,
            permission: invitation.permission,
            sharedAt: new Date(),
            sharedBy: 'u1' // Current user
        };

        // Add to mock data
        if (!MOCK_SHARED_USERS[documentId]) {
            MOCK_SHARED_USERS[documentId] = [];
        }
        MOCK_SHARED_USERS[documentId].push(newUser);

        return newUser;
    },

    // Update user permission
    // Backend: Update item in DynamoDB ShareTable
    updateUserPermission: async (
        documentId: string,
        userId: string,
        permission: SharePermission
    ): Promise<SharedUser> => {
        await delay(300);

        const users = MOCK_SHARED_USERS[documentId] || [];
        const userIndex = users.findIndex(u => u.userId === userId);

        if (userIndex === -1) {
            throw new Error('User not found');
        }

        users[userIndex].permission = permission;
        return users[userIndex];
    },

    // Remove user access
    // Backend: Delete item from DynamoDB ShareTable
    removeUserAccess: async (documentId: string, userId: string): Promise<void> => {
        await delay(300);

        if (MOCK_SHARED_USERS[documentId]) {
            MOCK_SHARED_USERS[documentId] = MOCK_SHARED_USERS[documentId].filter(
                u => u.userId !== userId
            );
        }
    },

    // Generate shareable link
    // Backend:
    // 1. Generate unique linkId (UUID)
    // 2. Store in DynamoDB ShareLinks table
    // 3. Return full URL with linkId
    generateShareLink: async (
        documentId: string,
        permission: SharePermission = 'view',
        expiresAt?: Date
    ): Promise<ShareLink> => {
        await delay(400);

        const linkId = `link_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        const baseUrl = window.location.origin;

        const shareLink: ShareLink = {
            documentId,
            linkId,
            url: `${baseUrl}/shared/${linkId}`,
            accessLevel: 'public',
            permission,
            expiresAt,
            createdAt: new Date(),
            createdBy: 'u1' // Current user
        };

        return shareLink;
    },

    // Validate share link
    // Backend: Query DynamoDB ShareLinks table
    validateShareLink: async (linkId: string): Promise<ShareLink | null> => {
        await delay(300);
        // In production, query DynamoDB for the link using linkId
        // Check if expired
        // Return link details or null
        console.log('Validating link:', linkId); // Would query DB in production
        return null;
    },

    // Search users for sharing (autocomplete)
    // Backend: Query DynamoDB Users table or integrate with organization directory
    searchUsers: async (query: string): Promise<Array<{ email: string; name: string; avatar: string }>> => {
        await delay(300);

        // Mock user search results
        const mockUsers = [
            { email: 'john@example.com', name: 'John Doe', avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=random' },
            { email: 'jane@example.com', name: 'Jane Smith', avatar: 'https://ui-avatars.com/api/?name=Jane+Smith&background=random' },
            { email: 'bob@example.com', name: 'Bob Johnson', avatar: 'https://ui-avatars.com/api/?name=Bob+Johnson&background=random' }
        ];

        return mockUsers.filter(u =>
            u.email.toLowerCase().includes(query.toLowerCase()) ||
            u.name.toLowerCase().includes(query.toLowerCase())
        );
    }
};
