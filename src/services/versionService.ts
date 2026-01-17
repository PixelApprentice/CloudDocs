export interface DocumentVersion {
    id: string;
    documentId: string;
    version: number;
    title: string;
    content: string;
    createdAt: Date;
    createdBy: {
        id: string;
        name: string;
        avatar: string;
    };
    changes: string;
    size: number; // in bytes
    timeAgo: string;
}

// Mock version history data
// In production, this would be fetched from DynamoDB with documentId as partition key
// and version number or timestamp as sort key
const MOCK_VERSIONS: Record<string, DocumentVersion[]> = {
    '1': [
        {
            id: 'v1-12',
            documentId: '1',
            version: 12,
            title: 'Q4 Strategy Document',
            content: 'Current version content...',
            createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
            createdBy: {
                id: 'u1',
                name: 'John Doe',
                avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=0D8ABC&color=fff'
            },
            changes: 'Updated financial projections and market analysis',
            size: 45600,
            timeAgo: '2 hours ago'
        },
        {
            id: 'v1-11',
            documentId: '1',
            version: 11,
            title: 'Q4 Strategy Document',
            content: 'Previous version content...',
            createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
            createdBy: {
                id: 'u2',
                name: 'Sarah Wilson',
                avatar: 'https://ui-avatars.com/api/?name=Sarah+Wilson&background=E11D48&color=fff'
            },
            changes: 'Added team structure section',
            size: 44200,
            timeAgo: '5 hours ago'
        },
        {
            id: 'v1-10',
            documentId: '1',
            version: 10,
            title: 'Q4 Strategy Document',
            content: 'Older version content...',
            createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
            createdBy: {
                id: 'u3',
                name: 'Mike Chen',
                avatar: 'https://ui-avatars.com/api/?name=Mike+Chen&background=4F46E5&color=fff'
            },
            changes: 'Initial draft with key objectives',
            size: 38900,
            timeAgo: 'Yesterday'
        },
        {
            id: 'v1-9',
            documentId: '1',
            version: 9,
            title: 'Q4 Strategy Document',
            content: 'Even older version...',
            createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
            createdBy: {
                id: 'u1',
                name: 'John Doe',
                avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=0D8ABC&color=fff'
            },
            changes: 'Revised goals based on Q3 performance',
            size: 36500,
            timeAgo: '2 days ago'
        }
    ]
};

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const versionService = {
    // Get all versions for a document
    // Backend: Query DynamoDB with documentId, sort by version descending
    getVersionHistory: async (documentId: string): Promise<DocumentVersion[]> => {
        await delay(400);
        return MOCK_VERSIONS[documentId] || [];
    },

    // Get a specific version
    // Backend: Get item from DynamoDB with documentId and version
    getVersion: async (documentId: string, versionNumber: number): Promise<DocumentVersion | null> => {
        await delay(300);
        const versions = MOCK_VERSIONS[documentId] || [];
        return versions.find(v => v.version === versionNumber) || null;
    },

    // Restore a version (creates a new version with old content)
    // Backend: Create new version in DynamoDB with restored content
    restoreVersion: async (documentId: string, versionNumber: number): Promise<DocumentVersion> => {
        await delay(500);
        const versionToRestore = await versionService.getVersion(documentId, versionNumber);
        if (!versionToRestore) {
            throw new Error('Version not found');
        }

        // Create new version with restored content
        const newVersion: DocumentVersion = {
            ...versionToRestore,
            id: `v${documentId}-${Date.now()}`,
            version: (MOCK_VERSIONS[documentId]?.[0]?.version || 0) + 1,
            createdAt: new Date(),
            changes: `Restored from version ${versionNumber}`,
            timeAgo: 'Just now'
        };

        // Add to mock data
        if (MOCK_VERSIONS[documentId]) {
            MOCK_VERSIONS[documentId].unshift(newVersion);
        }

        return newVersion;
    },

    // Compare two versions
    // Backend: Fetch both versions and return diff
    compareVersions: async (documentId: string, version1: number, version2: number): Promise<{
        version1: DocumentVersion;
        version2: DocumentVersion;
        diff: string;
    }> => {
        await delay(400);
        const v1 = await versionService.getVersion(documentId, version1);
        const v2 = await versionService.getVersion(documentId, version2);

        if (!v1 || !v2) {
            throw new Error('Version not found');
        }

        return {
            version1: v1,
            version2: v2,
            diff: 'Diff would be calculated here using a diff algorithm'
        };
    }
};
