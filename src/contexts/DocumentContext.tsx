import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { documentService, type Document } from '../services/documentService';
import { toast } from 'sonner';

interface DocumentContextType {
    documents: Document[];
    isLoading: boolean;
    error: string | null;
    toggleStar: (id: string) => Promise<void>;
    deleteDocument: (id: string, title: string) => Promise<void>;
    refreshDocuments: () => Promise<void>;
}

const DocumentContext = createContext<DocumentContextType | undefined>(undefined);

export function DocumentProvider({ children }: { children: ReactNode }) {
    const [documents, setDocuments] = useState<Document[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const refreshDocuments = async () => {
        setIsLoading(true);
        try {
            const data = await documentService.getAll();
            setDocuments(data);
            setError(null);
        } catch (err) {
            setError('Failed to fetch documents');
            toast.error('Failed to load documents');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        refreshDocuments();
    }, []);

    const toggleStar = async (id: string) => {
        try {
            // Optimistic update
            setDocuments(docs => docs.map(doc =>
                doc.id === id ? { ...doc, isStarred: !doc.isStarred } : doc
            ));

            const updatedDoc = await documentService.toggleStar(id);

            if (updatedDoc) {
                toast.success(updatedDoc.isStarred ? 'Added to Starred' : 'Removed from Starred');
            }
        } catch (err) {
            // Revert on error
            toast.error('Failed to update star status');
            refreshDocuments();
        }
    };

    const deleteDocument = async (id: string, title: string) => {
        try {
            // Optimistic update
            setDocuments(docs => docs.filter(doc => doc.id !== id));
            toast.success(`"${title}" moved to Trash`);

            await documentService.delete(id);
        } catch (err) {
            toast.error('Failed to delete document');
            refreshDocuments();
        }
    };

    return (
        <DocumentContext.Provider value={{ documents, isLoading, error, toggleStar, deleteDocument, refreshDocuments }}>
            {children}
        </DocumentContext.Provider>
    );
}

export function useDocuments() {
    const context = useContext(DocumentContext);
    if (context === undefined) {
        throw new Error('useDocuments must be used within a DocumentProvider');
    }
    return context;
}
